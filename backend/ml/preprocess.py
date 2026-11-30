"""
Data preprocessing for Instagram fake-account detection.
Handles:
  - Column name normalization (spaces → underscores)
  - Outlier clipping on skewed count features
  - Log-transform for high-cardinality counts
"""
import pandas as pd
import numpy as np


# Rename to make them Python-friendly
COLUMN_MAP = {
    "profile pic": "profile_pic",
    "nums/length username": "nums_length_username",
    "fullname words": "fullname_words",
    "nums/length fullname": "nums_length_fullname",
    "name==username": "name_eq_username",
    "description length": "description_length",
    "external URL": "external_url",
    "private": "private",
    "#posts": "num_posts",
    "#followers": "num_followers",
    "#follows": "num_follows",
    "fake": "fake",
}

# These count features get log1p transform due to heavy skew
SKEWED_FEATURES = ["num_posts", "num_followers", "num_follows"]


def load_and_clean(path: str) -> pd.DataFrame:
    df = pd.read_csv(path)
    df = df.rename(columns=COLUMN_MAP)

    # Sanity check: drop rows where target is missing
    df = df.dropna(subset=["fake"])
    df["fake"] = df["fake"].astype(int)

    return df


def add_engineered_features(df: pd.DataFrame) -> pd.DataFrame:
    """
    Add a few domain-motivated features that help the model:
    - follower_following_ratio: fakes usually follow more than followed
    - posts_per_follower
    - has_zero_posts flag
    """
    df = df.copy()

    df["follower_following_ratio"] = df["num_followers"] / (df["num_follows"] + 1)
    df["posts_per_follower"] = df["num_posts"] / (df["num_followers"] + 1)
    df["zero_posts"] = (df["num_posts"] == 0).astype(int)
    df["zero_followers"] = (df["num_followers"] == 0).astype(int)

    return df


def apply_log_transform(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    for col in SKEWED_FEATURES:
        df[col] = np.log1p(df[col])
    return df


def get_feature_columns() -> list:
    return [
        "profile_pic",
        "nums_length_username",
        "fullname_words",
        "nums_length_fullname",
        "name_eq_username",
        "description_length",
        "external_url",
        "private",
        "num_posts",
        "num_followers",
        "num_follows",
        "follower_following_ratio",
        "posts_per_follower",
        "zero_posts",
        "zero_followers",
    ]