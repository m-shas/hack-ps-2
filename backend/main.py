from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.logging import logger
from app.core.middleware import RequestContextMiddleware
from app.api.router import root_router
from app.db.postgres import init_postgres
from app.db.redis import init_redis, close_redis
from app.db.qdrant import init_qdrant
from app.db.neo4j import init_neo4j, close_neo4j

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    description="Production Enterprise FastAPI Architecture Foundation"
)

# Enterprise Middleware Stack
app.add_middleware(RequestContextMiddleware)

if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

# Include All Routers
app.include_router(root_router)

@app.on_event("startup")
async def startup_event():
    logger.info("Initializing Enterprise Backend Database Connections...")
    await init_postgres()
    await init_redis()
    await init_qdrant()
    await init_neo4j()
    logger.info("DIOS Enterprise Core Infrastructure ready.")

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("Closing Enterprise Backend Connections...")
    await close_redis()
    await close_neo4j()

@app.get("/", summary="Root Ingress Check")
async def root():
    return {
        "platform": settings.PROJECT_NAME,
        "status": "ONLINE",
        "version": settings.VERSION,
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
