from fastapi import APIRouter, HTTPException
from app.ml_service import ml_service

router = APIRouter(prefix="/api", tags=["Metrics"])


@router.get("/metrics")
def get_metrics():
    if not ml_service.ready or ml_service.dashboard_metrics is None:
        raise HTTPException(status_code=503, detail="Metrics not available.")
    return ml_service.dashboard_metrics