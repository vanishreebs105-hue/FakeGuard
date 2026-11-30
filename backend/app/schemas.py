from pydantic import BaseModel, Field
from typing import List, Optional


class AccountFeatures(BaseModel):
    """Raw Instagram account features supplied by the user."""
    profile_pic: int = Field(..., ge=0, le=1, description="Has profile picture (0/1)")
    nums_length_username: float = Field(..., ge=0, le=1, description="Digits ratio in username")
    fullname_words: int = Field(..., ge=0, description="Words in full name")
    nums_length_fullname: float = Field(..., ge=0, le=1, description="Digits ratio in full name")
    name_eq_username: int = Field(..., ge=0, le=1, description="Full name equals username (0/1)")
    description_length: int = Field(..., ge=0, description="Bio length")
    external_url: int = Field(..., ge=0, le=1, description="Has external URL (0/1)")
    private: int = Field(..., ge=0, le=1, description="Account is private (0/1)")
    num_posts: int = Field(..., ge=0, description="Number of posts")
    num_followers: int = Field(..., ge=0, description="Number of followers")
    num_follows: int = Field(..., ge=0, description="Number of accounts followed")

    class Config:
        json_schema_extra = {
            "example": {
                "profile_pic": 0,
                "nums_length_username": 0.45,
                "fullname_words": 1,
                "nums_length_fullname": 0.0,
                "name_eq_username": 0,
                "description_length": 0,
                "external_url": 1,
                "private": 0,
                "num_posts": 3,
                "num_followers": 15,
                "num_follows": 1200,
            }
        }


class PredictionResponse(BaseModel):
    prediction: int           # 0 = real, 1 = fake, -1 = inconclusive
    label: str                # "Real" | "Fake" | "Inconclusive"
    confidence: float         # probability of predicted class
    fake_probability: float
    real_probability: float
    risk_level: str           # "low" | "moderate" | "high"     # "low" | "medium" | "high"


class BatchPredictionItem(BaseModel):
    row_index: int
    prediction: int
    label: str
    confidence: float
    fake_probability: float


class BatchPredictionResponse(BaseModel):
    total: int
    fake_count: int
    real_count: int
    results: List[BatchPredictionItem]


class FeatureInfo(BaseModel):
    name: str
    label: str
    type: str                 # "binary" | "float" | "int"
    min: float
    max: float
    step: float
    description: str


class ExplanationItem(BaseModel):
    feature: str
    value: float
    shap_value: float
    direction: str            # "increases_fake" | "decreases_fake"


class ExplanationResponse(BaseModel):
    prediction: int
    label: str
    base_value: float
    fake_probability: float
    contributions: List[ExplanationItem]


class HistoryItem(BaseModel):
    id: int
    created_at: str
    prediction: int
    label: str
    confidence: float
    fake_probability: float
    input_summary: str

    class Config:
        from_attributes = True


class HistoryResponse(BaseModel):
    total: int
    items: List[HistoryItem]

    # ─────────────────────────────────────────────
# Authentication schemas
# ─────────────────────────────────────────────

class UserRegister(BaseModel):
    username: str = Field(..., min_length=3, max_length=64)
    password: str = Field(..., min_length=6, max_length=128)
    email: Optional[str] = None
    full_name: Optional[str] = None


class UserLogin(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    email: Optional[str] = None
    full_name: Optional[str] = None

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


    # ─────────────────────────────────────────────
# OTP / Registration flow schemas
# ─────────────────────────────────────────────

class RegisterInitiate(BaseModel):
    """Step 1 of registration: user provides credentials, backend sends OTP."""
    username: str = Field(..., min_length=3, max_length=64)
    password: str = Field(..., min_length=6, max_length=128)
    email: str = Field(..., min_length=5, max_length=128)
    full_name: Optional[str] = None


class OTPVerify(BaseModel):
    """Step 2 of registration or login: user submits the OTP they received."""
    email: str
    otp_code: str = Field(..., min_length=4, max_length=8)


class LoginInitiate(BaseModel):
    """Step 1 of login: user submits credentials, backend sends OTP."""
    username: str
    password: str


class OTPResponse(BaseModel):
    """Response after sending an OTP."""
    message: str
    email_hint: str  # e.g., "v***@gmail.com" for security
    email:str
    expires_in_minutes: int

    