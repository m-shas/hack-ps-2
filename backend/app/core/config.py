import os
from typing import List, Union, Dict, Any
from pydantic import AnyHttpUrl, validator, Field
try:
    from pydantic_settings import BaseSettings, SettingsConfigDict
except ImportError:
    from pydantic import BaseSettings
    SettingsConfigDict = None

class Settings(BaseSettings):
    PROJECT_NAME: str = "Decision Intelligence OS (DIOS)"
    VERSION: str = "1.0.0-ENTERPRISE"
    API_V1_STR: str = "/api/v1"
    
    # Environment
    ENVIRONMENT: str = Field("development", env="ENVIRONMENT")
    DEBUG: bool = Field(True, env="DEBUG")
    
    # Security & JWT Authentication
    SECRET_KEY: str = Field("dios-production-super-secret-enterprise-jwt-key-2026", env="SECRET_KEY")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8 # 8 days
    
    # CORS Origins
    BACKEND_CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:8000", "*"]

    # PostgreSQL Connection Settings
    POSTGRES_SERVER: str = Field("localhost", env="POSTGRES_SERVER")
    POSTGRES_PORT: int = Field(5432, env="POSTGRES_PORT")
    POSTGRES_USER: str = Field("dios_user", env="POSTGRES_USER")
    POSTGRES_PASSWORD: str = Field("dios_password", env="POSTGRES_PASSWORD")
    POSTGRES_DB: str = Field("dios_db", env="POSTGRES_DB")
    ASYNC_DATABASE_URI: str = ""

    # Redis Connection Settings
    REDIS_HOST: str = Field("localhost", env="REDIS_HOST")
    REDIS_PORT: int = Field(6379, env="REDIS_PORT")
    REDIS_DB: int = Field(0, env="REDIS_DB")
    REDIS_PASSWORD: str = Field("", env="REDIS_PASSWORD")
    REDIS_URL: str = ""

    # Qdrant Vector DB Settings
    QDRANT_HOST: str = Field("localhost", env="QDRANT_HOST")
    QDRANT_PORT: int = Field(6333, env="QDRANT_PORT")
    QDRANT_API_KEY: str = Field("", env="QDRANT_API_KEY")

    # Neo4j Knowledge Graph Settings
    NEO4J_URI: str = Field("bolt://localhost:7687", env="NEO4J_URI")
    NEO4J_USER: str = Field("neo4j", env="NEO4J_USER")
    NEO4J_PASSWORD: str = Field("dios_neo4j_password", env="NEO4J_PASSWORD")

    def model_post_init(self, __context: Any) -> None:
        if not self.ASYNC_DATABASE_URI:
            env_db_url = os.getenv("DATABASE_URL")
            if env_db_url:
                self.ASYNC_DATABASE_URI = env_db_url
            else:
                self.ASYNC_DATABASE_URI = f"sqlite+aiosqlite:///./dios_dev.db"
                
        if not self.REDIS_URL:
            env_redis_url = os.getenv("REDIS_URL")
            if env_redis_url:
                self.REDIS_URL = env_redis_url
            else:
                pwd = f":{self.REDIS_PASSWORD}@" if self.REDIS_PASSWORD else ""
                self.REDIS_URL = f"redis://{pwd}{self.REDIS_HOST}:{self.REDIS_PORT}/{self.REDIS_DB}"

settings = Settings()
