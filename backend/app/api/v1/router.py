from fastapi import APIRouter
from app.api.v1.endpoints import health, auth, dios

api_router = APIRouter()

api_router.include_router(health.router, tags=["Health & System Telemetry"])
api_router.include_router(auth.router, prefix="/auth", tags=["Authentication & Security"])
api_router.include_router(dios.router, tags=["Decision Intelligence OS"])
