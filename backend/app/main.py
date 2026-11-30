from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app.ml_service import ml_service

# Import routes
from app.routes import health, features, predict, metrics, explain, history, auth


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    Base.metadata.create_all(bind=engine)
    print("[startup] Database tables ensured.")
    ml_service.load()
    print("[startup] ML model loaded.")
    yield
    # Shutdown
    print("[shutdown] Goodbye.")


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description=(
        "REST API for detecting fake Instagram accounts using "
        "quantum-inspired feature encoding + XGBoost."
    ),
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(health.router)
app.include_router(features.router)
app.include_router(predict.router)
app.include_router(metrics.router)
app.include_router(explain.router)
app.include_router(history.router)
app.include_router(auth.router)


@app.get("/", tags=["Root"])
def root():
    return {
        "app": settings.app_name,
        "version": settings.app_version,
        "docs": "/docs",
   "endpoints": [
    "/api/health",
    "/api/features",
    "/api/predict",
    "/api/predict/batch",
    "/api/metrics",
    "/api/explain",
    "/api/history",
    "/api/auth/register",
    "/api/auth/login",
    "/api/auth/me",
    "/api/auth/register-init",
    "/api/auth/register-verify",
    "/api/auth/login-init",
    "/api/auth/login-verify",
],
    }