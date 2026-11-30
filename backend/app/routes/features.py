from fastapi import APIRouter
from typing import List

from app.schemas import FeatureInfo

router = APIRouter(prefix="/api", tags=["Features"])


FEATURES: List[FeatureInfo] = [
    FeatureInfo(name="profile_pic", label="Has Profile Picture",
                type="binary", min=0, max=1, step=1,
                description="1 if the account has a profile picture, otherwise 0."),
    FeatureInfo(name="nums_length_username", label="Digits Ratio in Username",
                type="float", min=0, max=1, step=0.01,
                description="Ratio of numeric characters to total length of the username."),
    FeatureInfo(name="fullname_words", label="Full Name Word Count",
                type="int", min=0, max=10, step=1,
                description="Number of words in the account's full name."),
    FeatureInfo(name="nums_length_fullname", label="Digits Ratio in Full Name",
                type="float", min=0, max=1, step=0.01,
                description="Ratio of numeric characters to total length of the full name."),
    FeatureInfo(name="name_eq_username", label="Name Equals Username",
                type="binary", min=0, max=1, step=1,
                description="1 if the full name matches the username exactly."),
    FeatureInfo(name="description_length", label="Bio Description Length",
                type="int", min=0, max=200, step=1,
                description="Number of characters in the account's bio."),
    FeatureInfo(name="external_url", label="Has External URL",
                type="binary", min=0, max=1, step=1,
                description="1 if the account links to an external URL."),
    FeatureInfo(name="private", label="Is Private",
                type="binary", min=0, max=1, step=1,
                description="1 if the account is private."),
    FeatureInfo(name="num_posts", label="Number of Posts",
                type="int", min=0, max=5000, step=1,
                description="Total number of posts on the account."),
    FeatureInfo(name="num_followers", label="Followers",
                type="int", min=0, max=2000000, step=1,
                description="Number of accounts following this account."),
    FeatureInfo(name="num_follows", label="Following",
                type="int", min=0, max=2000000, step=1,
                description="Number of accounts this account is following."),
]


@router.get("/features", response_model=List[FeatureInfo])
def get_features():
    return FEATURES
