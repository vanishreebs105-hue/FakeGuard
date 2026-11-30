from fastapi import APIRouter

from app.config import settings
from app.ml_service import ml_service

router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health")
def health():
    return {
        "status": "ok",
        "app": settings.app_name,
        "version": settings.app_version,
        "model_loaded": ml_service.ready,
    }