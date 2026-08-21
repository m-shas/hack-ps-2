from typing import Optional
from neo4j import AsyncGraphDatabase, AsyncDriver
from app.core.config import settings
from app.core.logging import logger

neo4j_driver: Optional[AsyncDriver] = None

async def init_neo4j():
    global neo4j_driver
    try:
        neo4j_driver = AsyncGraphDatabase.driver(
            settings.NEO4J_URI,
            auth=(settings.NEO4J_USER, settings.NEO4J_PASSWORD)
        )
        logger.info("Initialized Async Neo4j GraphDatabase driver wrapper.")
    except Exception as e:
        logger.warning(f"Neo4j driver initialization warning: {str(e)}")
        neo4j_driver = None

async def close_neo4j():
    global neo4j_driver
    if neo4j_driver:
        await neo4j_driver.close()
        logger.info("Closed Neo4j GraphDatabase driver connections.")
