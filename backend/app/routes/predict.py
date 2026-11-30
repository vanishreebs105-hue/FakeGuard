import json
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
import pandas as pd
import io

from app.schemas import (
    AccountFeatures, PredictionResponse,
    BatchPredictionResponse, BatchPredictionItem,
)
from app.ml_service import ml_service
from app.database import get_db
from app.db_models import PredictionLog

router = APIRouter(prefix="/api", tags=["Prediction"])


def _risk_level(fake_p: float) -> str:
    if fake_p >= 0.75:
        return "high"
    if fake_p >= 0.25:
        return "moderate"
    return "low"


def _classify(fake_p: float) -> tuple[int, str]:
    """Three-way classification with an uncertainty zone."""
    if fake_p >= 0.75:
        return 1, "Fake"
    if fake_p <= 0.25:
        return 0, "Real"
    return -1, "Inconclusive"


@router.post("/predict", response_model=PredictionResponse)
def predict_single(payload: AccountFeatures, db: Session = Depends(get_db)):
    if not ml_service.ready:
        raise HTTPException(status_code=503, detail="Model not loaded yet.")

    record = payload.model_dump()
    result = ml_service.predict([record])

    real_p, fake_p = result["probabilities"][0]
    pred, label = _classify(float(fake_p))
    confidence = max(real_p, fake_p)

    # Log to DB
    log = PredictionLog(
        input_json=json.dumps(record),
        prediction=pred,
        label=label,
        confidence=float(confidence),
        fake_probability=float(fake_p),
    )
    db.add(log)
    db.commit()

    return PredictionResponse(
        prediction=pred,
        label=label,
        confidence=float(confidence),
        fake_probability=float(fake_p),
        real_probability=float(real_p),
        risk_level=_risk_level(fake_p),
    )


@router.post("/predict/batch", response_model=BatchPredictionResponse)
async def predict_batch(file: UploadFile = File(...)):
    if not ml_service.ready:
        raise HTTPException(status_code=503, detail="Model not loaded yet.")
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only .csv files are accepted.")

    contents = await file.read()
    try:
        df = pd.read_csv(io.BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not parse CSV: {e}")

    required = [
        "profile_pic", "nums_length_username", "fullname_words",
        "nums_length_fullname", "name_eq_username", "description_length",
        "external_url", "private", "num_posts", "num_followers", "num_follows",
    ]
    missing = [c for c in required if c not in df.columns]
    if missing:
        raise HTTPException(
            status_code=400,
            detail=f"Missing required columns: {missing}",
        )

    records = df[required].to_dict(orient="records")
    result = ml_service.predict(records)

    items = []
    fake_count = 0
    for i, (pred, proba) in enumerate(zip(result["predictions"], result["probabilities"])):
        real_p, fake_p = proba
        pred = int(pred)
        if pred == 1:
            fake_count += 1
        items.append(BatchPredictionItem(
            row_index=i,
            prediction=pred,
            label="Fake" if pred == 1 else "Real",
            confidence=float(max(real_p, fake_p)),
            fake_probability=float(fake_p),
        ))

    return BatchPredictionResponse(
        total=len(items),
        fake_count=fake_count,
        real_count=len(items) - fake_count,
        results=items,
    )