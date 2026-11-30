import json
import os
import sys
import joblib
import numpy as np
import pandas as pd

# Register encoder under original module name (needed to unpickle model.pkl)
from app.quantum_feature_map import QuantumFeatureEncoder
sys.modules["quantum_feature_map"] = sys.modules["app.quantum_feature_map"]

from app.config import settings


class MLService:
    """Loads the trained model + quantum encoder once at startup."""

    def __init__(self):
        self.model = None
        self.encoder = None
        self.feature_columns = None
        self.dashboard_metrics = None
        self.ready = False

    def load(self):
        model_dir = settings.model_dir
        model_path = os.path.join(model_dir, "model.pkl")
        encoder_path = os.path.join(model_dir, "encoder.pkl")
        cols_path = os.path.join(model_dir, "feature_columns.pkl")
        metrics_path = os.path.join(model_dir, "dashboard_metrics.json")

        self.model = joblib.load(model_path)
        self.encoder = joblib.load(encoder_path)
        self.feature_columns = joblib.load(cols_path)

        if os.path.exists(metrics_path):
            with open(metrics_path, "r") as f:
                self.dashboard_metrics = json.load(f)

        self.ready = True

    # ------------------------------------------------------------------
    # Internal preprocessing — mirrors train.py exactly
    # ------------------------------------------------------------------
    @staticmethod
    def _engineer(df: pd.DataFrame) -> pd.DataFrame:
        df = df.copy()
        df["follower_following_ratio"] = df["num_followers"] / (df["num_follows"] + 1)
        df["posts_per_follower"] = df["num_posts"] / (df["num_followers"] + 1)
        df["zero_posts"] = (df["num_posts"] == 0).astype(int)
        df["zero_followers"] = (df["num_followers"] == 0).astype(int)
        return df

    @staticmethod
    def _log_transform(df: pd.DataFrame) -> pd.DataFrame:
        df = df.copy()
        for col in ["num_posts", "num_followers", "num_follows"]:
            df[col] = np.log1p(df[col])
        return df

    def _prepare(self, records: list[dict]) -> np.ndarray:
        df = pd.DataFrame(records)
        df = self._engineer(df)
        df = self._log_transform(df)
        X_raw = df[self.feature_columns].values.astype(float)
        return self.encoder.transform(X_raw)

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------
    def predict(self, records: list[dict]) -> dict:
        X = self._prepare(records)
        proba = self.model.predict_proba(X)
        preds = self.model.predict(X)
        return {
            "predictions": preds.tolist(),
            "probabilities": proba.tolist(),  # [ [real_p, fake_p], ... ]
        }

    def explain(self, record: dict, top_k: int = 8) -> dict:
        """Compute SHAP values for a single prediction."""
        import shap

        X = self._prepare([record])
        explainer = shap.TreeExplainer(self.model)
        shap_values = explainer.shap_values(X)

        # For binary XGBoost, shap_values may be a single array
        if isinstance(shap_values, list):
            sv = shap_values[0][0]
        else:
            sv = shap_values[0]

        base_value = explainer.expected_value
        if isinstance(base_value, (list, np.ndarray)):
            base_value = float(np.array(base_value).flatten()[0])

        # Features from the quantum-encoded space — map back the first N
        n_orig = len(self.feature_columns)
        contributions = []
        for i, name in enumerate(self.feature_columns):
            contributions.append({
                "feature": name,
                "value": float(record.get(name, 0.0)),
                "shap_value": float(sv[i]),
                "direction": "increases_fake" if sv[i] > 0 else "decreases_fake",
            })

        contributions.sort(key=lambda c: abs(c["shap_value"]), reverse=True)
        contributions = contributions[:top_k]

        proba = self.model.predict_proba(X)[0]
        return {
            "prediction": int(np.argmax(proba)),
            "label": "Fake" if np.argmax(proba) == 1 else "Real",
            "base_value": base_value,
            "fake_probability": float(proba[1]),
            "contributions": contributions,
        }


ml_service = MLService()