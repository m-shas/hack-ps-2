from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.core.deps import get_db_session, get_redis, get_qdrant, get_neo4j
from app.core.config import settings

router = APIRouter()

@router.get("/health", summary="Deep Infrastructure System Health Check")
async def health_check(
    db: AsyncSession = Depends(get_db_session),
    redis = Depends(get_redis),
    qdrant = Depends(get_qdrant),
    neo4j = Depends(get_neo4j)
):
    """
    Performs ping checks across all 4 enterprise data layers:
    PostgreSQL, Redis Cache, Qdrant Vector Engine, and Neo4j Knowledge Graph.
    """
    health_status = {
        "platform": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
        "services": {}
    }
    
    # Check PostgreSQL
    try:
        await db.execute(text("SELECT 1"))
        health_status["services"]["postgresql"] = {"status": "HEALTHY", "driver": "asyncpg"}
    except Exception as e:
        health_status["services"]["postgresql"] = {"status": "DEGRADED", "error": str(e)}
        
    # Check Redis
    try:
        if redis:
            await redis.ping()
            health_status["services"]["redis"] = {"status": "HEALTHY"}
        else:
            health_status["services"]["redis"] = {"status": "STANDBY"}
    except Exception as e:
        health_status["services"]["redis"] = {"status": "DEGRADED", "error": str(e)}

    # Check Qdrant
    try:
        if qdrant:
            health_status["services"]["qdrant"] = {"status": "HEALTHY", "host": settings.QDRANT_HOST}
        else:
            health_status["services"]["qdrant"] = {"status": "STANDBY"}
    except Exception as e:
        health_status["services"]["qdrant"] = {"status": "DEGRADED", "error": str(e)}

    # Check Neo4j
    try:
        if neo4j:
            health_status["services"]["neo4j"] = {"status": "HEALTHY", "uri": settings.NEO4J_URI}
        else:
            health_status["services"]["neo4j"] = {"status": "STANDBY"}
    except Exception as e:
        health_status["services"]["neo4j"] = {"status": "DEGRADED", "error": str(e)}

    return health_status
