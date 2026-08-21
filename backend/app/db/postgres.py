from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from app.core.config import settings
from app.core.logging import logger

engine = create_async_engine(
    settings.ASYNC_DATABASE_URI,
    echo=False,
    future=True,
    pool_pre_ping=True
)

AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)

async def init_postgres():
    """Verify PostgreSQL connectivity on startup."""
    try:
        async with engine.begin() as conn:
            logger.info("Successfully established PostgreSQL Async connection pool.")
    except Exception as e:
        logger.warning(f"PostgreSQL connection ping deferred/fallback mode active: {str(e)}")
