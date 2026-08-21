from typing import Optional
from qdrant_client import QdrantClient, AsyncQdrantClient
from app.core.config import settings
from app.core.logging import logger

qdrant_client: Optional[AsyncQdrantClient] = None

async def init_qdrant():
    global qdrant_client
    try:
        qdrant_client = AsyncQdrantClient(
            host=settings.QDRANT_HOST,
            port=settings.QDRANT_PORT,
            api_key=settings.QDRANT_API_KEY if settings.QDRANT_API_KEY else None,
            timeout=3.0
        )
        logger.info("Initialized Async Qdrant Vector client wrapper.")
    except Exception as e:
        logger.warning(f"Qdrant client initialization warning: {str(e)}")
        qdrant_client = None
