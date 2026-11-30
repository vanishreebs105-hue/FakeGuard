"""
Train XGBoost on quantum-encoded Instagram account features.
Evaluates on the held-out test.csv.
"""
import os
import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report,
    roc_curve,
)
from xgboost import XGBClassifier

from preprocess import (
    load_and_clean,
    add_engineered_features,
    apply_log_transform,
    get_feature_columns,
)
from quantum_feature_map import QuantumFeatureEncoder


DATA_DIR = "../data"
MODEL_DIR = "saved_model"
os.makedirs(MODEL_DIR, exist_ok=True)


def main():
    print("=" * 65)
    print(" Instagram Fake Account Detection — Training Pipeline")
    print("=" * 65)

    # ---- 1. Load & preprocess ----
    print("\n[1/6] Loading data...")
    train_df = load_and_clean(f"{DATA_DIR}/train.csv")
    test_df = load_and_clean(f"{DATA_DIR}/test.csv")
    print(f"      Train: {train_df.shape}   Test: {test_df.shape}")

    train_df = add_engineered_features(train_df)
    test_df = add_engineered_features(test_df)

    train_df = apply_log_transform(train_df)
    test_df = apply_log_transform(test_df)

    feature_cols = get_feature_columns()
    X_train_raw = train_df[feature_cols].values
    y_train = train_df["fake"].values
    X_test_raw = test_df[feature_cols].values
    y_test = test_df["fake"].values

    print(f"      Class balance (train): "
          f"real={np.sum(y_train == 0)}  fake={np.sum(y_train == 1)}")

    # ---- 2. Quantum-inspired encoding ----
    print("\n[2/6] Applying quantum-inspired feature encoding...")
    encoder = QuantumFeatureEncoder(entanglement_top_k=4)
    X_train = encoder.fit_transform(X_train_raw)
    X_test = encoder.transform(X_test_raw)
    print(f"      Encoded feature dim: {X_train_raw.shape[1]} → {X_train.shape[1]}")

    # ---- 3. Train ----
    print("\n[3/6] Training XGBoost classifier...")
    model = XGBClassifier(
        n_estimators=400,
        max_depth=6,
        learning_rate=0.08,
        subsample=0.9,
        colsample_bytree=0.9,
        min_child_weight=2,
        gamma=0.1,
        reg_alpha=0.05,
        reg_lambda=1.0,
        eval_metric="logloss",
        random_state=42,
        n_jobs=-1,
    )
    model.fit(X_train, y_train)
    print("      Done.")

    # ---- 4. Evaluate ----
    print("\n[4/6] Evaluating on test set...")
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]

    metrics = {
        "accuracy":  accuracy_score(y_test, y_pred),
        "precision": precision_score(y_test, y_pred),
        "recall":    recall_score(y_test, y_pred),
        "f1":        f1_score(y_test, y_pred),
        "roc_auc":   roc_auc_score(y_test, y_proba),
    }

    print("\n      ┌──────────────────────────────┐")
    for name, val in metrics.items():
        print(f"      │  {name:<12} : {val:.4f}       │")
    print("      └──────────────────────────────┘")

    print("\n      Classification report:")
    print(classification_report(y_test, y_pred,
                                target_names=["Real", "Fake"]))

    cm = confusion_matrix(y_test, y_pred)
    print("      Confusion matrix:")
    print(f"        TN={cm[0,0]:4d}   FP={cm[0,1]:4d}")
    print(f"        FN={cm[1,0]:4d}   TP={cm[1,1]:4d}")

    # ---- 5. Feature importance ----
    print("\n[5/6] Top-10 feature importances:")
    importances = model.feature_importances_
    # First 15 dims correspond to original features
    n_orig = len(feature_cols)
    orig_importance = importances[:n_orig]
    order = np.argsort(orig_importance)[::-1]
    for idx in order[:10]:
        print(f"      {feature_cols[idx]:<28} {orig_importance[idx]:.4f}")

    # ---- 6. Save artifacts ----
    print("\n[6/6] Saving artifacts...")
    joblib.dump(model, f"{MODEL_DIR}/model.pkl")
    joblib.dump(encoder, f"{MODEL_DIR}/encoder.pkl")
    joblib.dump(feature_cols, f"{MODEL_DIR}/feature_columns.pkl")

    # Save metrics for the frontend dashboard to consume
    import json
    fpr, tpr, _ = roc_curve(y_test, y_proba)
    dashboard_metrics = {
        "metrics": {k: float(v) for k, v in metrics.items()},
        "confusion_matrix": cm.tolist(),
        "roc_curve": {
            "fpr": fpr[::max(1, len(fpr)//50)].tolist(),
            "tpr": tpr[::max(1, len(tpr)//50)].tolist(),
        },
        "feature_importance": {
            feature_cols[i]: float(orig_importance[i]) for i in order
        },
        "class_balance": {
            "real": int(np.sum(y_test == 0)),
            "fake": int(np.sum(y_test == 1)),
        },
        "dataset": {
            "train_size": int(len(train_df)),
            "test_size": int(len(test_df)),
            "n_features_original": n_orig,
            "n_features_encoded": int(X_train.shape[1]),
        },
    }
    with open(f"{MODEL_DIR}/dashboard_metrics.json", "w") as f:
        json.dump(dashboard_metrics, f, indent=2)

    print(f"      Saved to {MODEL_DIR}/")
    print("\n✅ Training complete.\n")


if __name__ == "__main__":
    main()