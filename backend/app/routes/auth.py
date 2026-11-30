"""
Authentication routes with email OTP verification.

Flow:
  Registration:
    1. POST /api/auth/register-init  → sends OTP to email
    2. POST /api/auth/register-verify → verifies OTP, creates user, logs in

  Login:
    1. POST /api/auth/login-init    → verifies password, sends OTP
    2. POST /api/auth/login-verify  → verifies OTP, returns token

  Legacy (kept for compatibility):
    POST /api/auth/register  → direct registration (no OTP)
    POST /api/auth/login     → direct login (no OTP)
    GET  /api/auth/me        → current user
"""
from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session

from app.database import get_db
from app.db_models import User, PendingUser
from app.schemas import (
    UserRegister,
    UserLogin,
    UserOut,
    TokenResponse,
    RegisterInitiate,
    OTPVerify,
    LoginInitiate,
    OTPResponse,
)
from app.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
)
from app.email_service import send_otp_email
from app.otp_service import (
    is_rate_limited,
    log_otp_request,
    mask_email,
    create_pending_user,
    verify_pending_otp,
    create_login_otp,
    verify_login_otp,
)
from app.config import settings

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


# ─────────────────────────────────────────────
# Legacy endpoints (no OTP — kept for demo)
# ─────────────────────────────────────────────

@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    """Legacy: direct registration without OTP."""
    existing = db.query(User).filter(User.username == payload.username).first()
    if existing:
        raise HTTPException(status_code=409, detail="Username already taken")

    if payload.email:
        email_used = db.query(User).filter(User.email == payload.email).first()
        if email_used:
            raise HTTPException(status_code=409, detail="Email already registered")

    user = User(
        username=payload.username,
        email=payload.email,
        full_name=payload.full_name,
        hashed_password=hash_password(payload.password),
        is_active=1,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user_id=user.id, username=user.username)
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserOut.model_validate(user),
    )


@router.post("/login", response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    """Legacy: direct login without OTP."""
    user = db.query(User).filter(User.username == payload.username).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account is disabled")

    token = create_access_token(user_id=user.id, username=user.username)
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserOut.model_validate(user),
    )


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    return UserOut.model_validate(current_user)


# ─────────────────────────────────────────────
# OTP-based Registration
# ─────────────────────────────────────────────

@router.post("/register-init", response_model=OTPResponse)
async def register_init(
    payload: RegisterInitiate,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """
    Step 1 of registration.
    Stores pending user, sends OTP via email.
    """
    # Check conflicts with existing users
    if db.query(User).filter(User.username == payload.username).first():
        raise HTTPException(status_code=409, detail="Username already taken")
    if db.query(User).filter(User.email == payload.email).first():
        raise HTTPException(status_code=409, detail="Email already registered")

    # Rate limit
    if is_rate_limited(db, payload.email):
        raise HTTPException(
            status_code=429,
            detail="Too many OTP requests. Please try again later.",
        )

    # Create pending user + OTP
    _, otp = create_pending_user(
        db,
        username=payload.username,
        email=payload.email,
        full_name=payload.full_name,
        hashed_password=hash_password(payload.password),
    )
    log_otp_request(db, payload.email)

    # Send OTP in background so the request returns fast
    background.add_task(
        send_otp_email,
        payload.email,
        otp,
        "verify your FakeGuard account",
    )
    return OTPResponse(
    message="Verification code sent to your email.",
    email_hint=mask_email(payload.email),
    email=payload.email,
    expires_in_minutes=settings.otp_expire_minutes,
)


@router.post("/register-verify", response_model=TokenResponse)
def register_verify(payload: OTPVerify, db: Session = Depends(get_db)):
    """
    Step 2 of registration.
    Verifies the OTP and creates the actual user account.
    """
    ok, message, pending = verify_pending_otp(db, payload.email, payload.otp_code)
    if not ok:
        raise HTTPException(status_code=400, detail=message)
    if pending is None:
        raise HTTPException(status_code=400, detail="Registration expired")

    # Double-check username/email aren't taken in the meantime
    if db.query(User).filter(User.username == pending.username).first():
        db.delete(pending)
        db.commit()
        raise HTTPException(status_code=409, detail="Username already taken")
    if db.query(User).filter(User.email == pending.email).first():
        db.delete(pending)
        db.commit()
        raise HTTPException(status_code=409, detail="Email already registered")

    # Create real user
    user = User(
        username=pending.username,
        email=pending.email,
        full_name=pending.full_name,
        hashed_password=pending.hashed_password,
        is_active=1,
    )
    db.add(user)
    db.delete(pending)
    db.commit()
    db.refresh(user)

    token = create_access_token(user_id=user.id, username=user.username)
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserOut.model_validate(user),
    )


# ─────────────────────────────────────────────
# OTP-based Login
# ─────────────────────────────────────────────

@router.post("/login-init", response_model=OTPResponse)
async def login_init(
    payload: LoginInitiate,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """
    Step 1 of login: verify password, then send OTP.
    """
    user = db.query(User).filter(User.username == payload.username).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account is disabled")
    if not user.email:
        raise HTTPException(
            status_code=400,
            detail="No email on file for this account",
        )

    if is_rate_limited(db, user.email):
        raise HTTPException(
            status_code=429,
            detail="Too many OTP requests. Please try again later.",
        )

    otp = create_login_otp(user.email, user.id)
    log_otp_request(db, user.email)

    background.add_task(
        send_otp_email,
        user.email,
        otp,
        "complete your FakeGuard sign-in",
    )

    return OTPResponse(
          message="Verification code sent to your email.",
    email_hint=mask_email(user.email),
    email=user.email,
    expires_in_minutes=settings.otp_expire_minutes,
    )


@router.post("/login-verify", response_model=TokenResponse)
def login_verify(payload: OTPVerify, db: Session = Depends(get_db)):
    """
    Step 2 of login: verify OTP, return token.
    """
    ok, message, user_id = verify_login_otp(payload.email, payload.otp_code)
    if not ok or user_id is None:
        raise HTTPException(status_code=400, detail=message)

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    token = create_access_token(user_id=user.id, username=user.username)
    return TokenResponse(
        access_token=token,
        token_type="bearer",
        user=UserOut.model_validate(user),
    )