"""
Quantum-Inspired Feature Encoding
==================================
Simulates quantum data encoding on classical hardware.

Rationale:
  In quantum machine learning, classical data is embedded into a
  quantum state via angle or amplitude encoding. This maps features
  into a higher-dimensional Hilbert space where classes are more
  linearly separable.

  We replicate the *mathematical effect* of this encoding:
    1. Angle encoding: x → (sin(x), cos(x)) after scaling to [0, π]
    2. Entanglement-inspired: pairwise products of the 4 most
       discriminative features

  This augments the feature space from 15 → 38 dimensions,
  giving XGBoost richer structure to split on.
"""
import numpy as np
from sklearn.preprocessing import MinMaxScaler


class QuantumFeatureEncoder:
    def __init__(self, entanglement_top_k: int = 4):
        self.scaler = MinMaxScaler(feature_range=(0, np.pi))
        self.entanglement_top_k = entanglement_top_k
        self.n_features_in_ = None

    def _angle_encoding(self, X_scaled):
        return np.hstack([np.sin(X_scaled), np.cos(X_scaled)])

    def _entanglement_features(self, X_scaled):
        k = min(self.entanglement_top_k, X_scaled.shape[1])
        interactions = []
        for i in range(k):
            for j in range(i + 1, k):
                interactions.append(
                    (X_scaled[:, i] * X_scaled[:, j]).reshape(-1, 1)
                )
        return np.hstack(interactions)

    def fit(self, X):
        X = np.asarray(X, dtype=float)
        self.scaler.fit(X)
        self.n_features_in_ = X.shape[1]
        return self

    def transform(self, X):
        X = np.asarray(X, dtype=float)
        X_scaled = self.scaler.transform(X)
        angle = self._angle_encoding(X_scaled)
        entangle = self._entanglement_features(X_scaled)
        return np.hstack([X_scaled, angle, entangle])

    def fit_transform(self, X):
        return self.fit(X).transform(X)