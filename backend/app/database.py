# [LEVEL 0 - REFERENCE] Async SQLAlchemy database setup
#
# Learning objective: SQLAlchemy 2.0 with async support.
# Key difference from PHP Eloquent: you must manage the session lifecycle explicitly.
# The session is not a global object — it is created per-request via Depends() in dependencies.py.
#
# Common pitfall: DetachedInstanceError
#   If you access a relationship attribute AFTER the session is closed, SQLAlchemy can't
#   lazy-load it and raises DetachedInstanceError. Solution: either eager-load with
#   selectinload() in your query, or access the attribute while the session is still open.

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from app.config import settings

engine = create_async_engine(
    settings.database_url,
    # echo=True logs every SQL statement — useful for learning, disable in production
    echo=False,
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,  # prevents DetachedInstanceError after commit
)


class Base(DeclarativeBase):
    """All SQLAlchemy models inherit from this base class."""
    pass


async def get_db() -> AsyncSession:
    """
    Dependency that provides a database session per request.
    Used via: async def my_route(db: AsyncSession = Depends(get_db))
    The 'yield' makes this a generator — code after yield runs on cleanup (after response).
    This is the Python equivalent of PHP's try/finally for resource management.
    """
    async with AsyncSessionLocal() as session:
        yield session
