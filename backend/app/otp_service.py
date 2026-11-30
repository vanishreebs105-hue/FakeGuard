"""
OTP generation, validation, and rate limiting.
"""
import random
import string
from datetime import datetime, timedelta

from sqlalchemy.orm import Session

from app.config import settings
from app.db_models import PendingUser, OTPRequest


# ─────────────────────────────────────────────
# Generation
# ─────────────────────────────────────────────

def generate_otp(length: int = 6) -> str:
    """Generate a random numeric OTP of the given length."""
    return "".join(random.choices(string.digits, k=length))


def _expiry_time() -> datetime:
    return datetime.utcnow() + timedelta(minutes=settings.otp_expire_minutes)


# ─────────────────────────────────────────────
# Rate limiting
# ─────────────────────────────────────────────

MAX_OTP_PER_HOUR = 5


def is_rate_limited(db: Session, email: str) -> bool:
    """Return True if the email has requested too many OTPs in the last hour."""
    one_hour_ago = datetime.utcnow() - timedelta(hours=1)
    count = (
        db.query(OTPRequest)
        .filter(OTPRequest.email == email)
        .filter(OTPRequest.requested_at >= one_hour_ago)
        .count()
    )
    return count >= MAX_OTP_PER_HOUR


def log_otp_request(db: Session, email: str) -> None:
    """Log an OTP request for rate-limiting purposes."""
    db.add(OTPRequest(email=email))
    db.commit()


# ─────────────────────────────────────────────
# Masking helper
# ─────────────────────────────────────────────

def mask_email(email: str) -> str:
    """
    Mask an email for display purposes.
    Example: vanishreebs105@gmail.com → v***@gmail.com
    """
    if "@" not in email:
        return email
    local, domain = email.split("@", 1)
    if len(local) <= 1:
        masked_local = local
    else:
        masked_local = local[0] + "***"
    return f"{masked_local}@{domain}"


# ─────────────────────────────────────────────
# Pending user management
# ─────────────────────────────────────────────

def create_pending_user(
    db: Session,
    *,
    username: str,
    email: str,
    full_name: str | None,
    hashed_password: str,
) -> tuple[PendingUser, str]:
    """
    Create or replace a pending user row and return (pending_user, otp).
    If a pending user with the same email or username exists, it is replaced.
    """
    # Remove any prior pending rows with same username or email
    db.query(PendingUser).filter(
        (PendingUser.username == username) | (PendingUser.email == email)
    ).delete(synchronize_session=False)
    db.commit()

    otp = generate_otp(6)
    pending = PendingUser(
        username=username,
        email=email,
        full_name=full_name,
        hashed_password=hashed_password,
        otp_code=otp,
        otp_expires_at=_expiry_time(),
        attempts=0,
    )
    db.add(pending)
    db.commit()
    db.refresh(pending)
    return pending, otp


def verify_pending_otp(
    db: Session, email: str, submitted_otp: str
) -> tuple[bool, str, PendingUser | None]:
    """
    Validate an OTP against a pending user.
    Returns (success, message, pending_user).
    """
    pending = (
        db.query(PendingUser).filter(PendingUser.email == email).first()
    )
    if not pending:
        return False, "No pending registration found for this email.", None

    if pending.otp_expires_at < datetime.utcnow():
        db.delete(pending)
        db.commit()
        return False, "OTP has expired. Please register again.", None

    if pending.attempts >= 5:
        db.delete(pending)
        db.commit()
        return False, "Too many failed attempts. Please register again.", None

    if pending.otp_code != submitted_otp.strip():
        pending.attempts += 1
        db.commit()
        return False, "Incorrect OTP. Please try again.", pending

    return True, "OTP verified successfully.", pending


# ─────────────────────────────────────────────
# Login OTP (in-memory for simplicity)
# ─────────────────────────────────────────────

# In-memory store for login OTPs:
#   { email: {"otp": "123456", "expires_at": datetime, "user_id": 1} }
_LOGIN_OTP_STORE: dict[str, dict] = {}


def create_login_otp(email: str, user_id: int) -> str:
    otp = generate_otp(6)
    _LOGIN_OTP_STORE[email] = {
        "otp": otp,
        "expires_at": _expiry_time(),
        "user_id": user_id,
        "attempts": 0,
    }
    return otp


def verify_login_otp(email: str, submitted_otp: str) -> tuple[bool, str, int | None]:
    entry = _LOGIN_OTP_STORE.get(email)
    if not entry:
        return False, "No pending login found for this email.", None

    if entry["expires_at"] < datetime.utcnow():
        _LOGIN_OTP_STORE.pop(email, None)
        return False, "OTP has expired. Please log in again.", None

    if entry["attempts"] >= 5:
        _LOGIN_OTP_STORE.pop(email, None)
        return False, "Too many failed attempts. Please log in again.", None

    if entry["otp"] != submitted_otp.strip():
        entry["attempts"] += 1
        return False, "Incorrect OTP. Please try again.", None

    user_id = entry["user_id"]
    _LOGIN_OTP_STORE.pop(email, None)
    return True, "Login verified successfully.", user_id