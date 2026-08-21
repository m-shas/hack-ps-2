import redis.asyncio as aioredis
from typing import Optional
from app.core.config import settings
from app.core.logging import logger

redis_client: Optional[aioredis.Redis] = None

async def init_redis():
    global redis_client
    try:
        redis_client = aioredis.from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True,
            socket_timeout=3.0
        )
        await redis_client.ping()
        logger.info("Successfully established Redis async cache connection.")
    except Exception as e:
        logger.warning(f"Redis connection offline/fallback active: {str(e)}")
        redis_client = None

async def close_redis():
    global redis_client
    if redis_client:
        await redis_client.close()
        logger.info("Closed Redis connections.")
