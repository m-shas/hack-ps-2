from typing import AsyncGenerator, Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import settings
from app.db.postgres import AsyncSessionLocal
from app.db.redis import redis_client
from app.db.qdrant import qdrant_client
from app.db.neo4j import neo4j_driver

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login")

async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """Dependency Provider for PostgreSQL Async Session."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()

async def get_redis():
    """Dependency Provider for Redis Async Client."""
    return redis_client

async def get_qdrant():
    """Dependency Provider for Qdrant Vector Client."""
    return qdrant_client

async def get_neo4j():
    """Dependency Provider for Neo4j Driver."""
    return neo4j_driver

async def get_current_user(token: str = Depends(oauth2_scheme)) -> dict:
    """Dependency Provider for authenticated user context via JWT token validation."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate authentication credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
        return {"user_id": user_id, "token_payload": payload}
    except JWTError:
        raise credentials_exception
