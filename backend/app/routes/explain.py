from fastapi import APIRouter, HTTPException
from app.schemas import AccountFeatures, ExplanationResponse
from app.ml_service import ml_service

router = APIRouter(prefix="/api", tags=["Explainability"])


@router.post("/explain", response_model=ExplanationResponse)
def explain(payload: AccountFeatures):
    if not ml_service.ready:
        raise HTTPException(status_code=503, detail="Model not loaded yet.")

    record = payload.model_dump()
    result = ml_service.explain(record, top_k=8)
    return ExplanationResponse(**result)