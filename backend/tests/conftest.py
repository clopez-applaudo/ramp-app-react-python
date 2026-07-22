# [LEVEL 0 - REFERENCE] Shared pytest fixtures
#
# Learning objective: pytest fixtures and conftest.py
#
# Key concepts:
#   - conftest.py is automatically discovered by pytest — no imports needed
#   - Fixtures are dependency-injected into test functions by parameter name
#   - scope="function" (default): fresh fixture per test — safe but slower
#   - scope="session": one fixture for the entire test run — faster, but state leaks between tests
#   - yield fixtures: code after yield is the teardown (like setUp/tearDown in PHPUnit)
#   - Fixtures can depend on other fixtures (composable)
#
# This conftest provides:
#   async_client    → FastAPI TestClient using an in-memory SQLite DB
#   test_user       → a User record in the test DB
#   auth_headers    → {"Authorization": "Bearer <token>"} for the test_user
#   test_project    → a Project record owned by test_user

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.database import Base, get_db
from app.main import app

# Use in-memory SQLite for tests — isolated, no file cleanup needed
# Using check_same_thread=False and StaticPool to share the connection across coroutines
TEST_DATABASE_URL = "sqlite+aiosqlite:///:memory:"


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.fixture
async def db_engine():
    """
    Create a fresh in-memory SQLite engine per test.
    scope=function (default) ensures each test starts with a clean DB.
    This is simpler than trying to rollback committed data.
    """
    engine = create_async_engine(TEST_DATABASE_URL, echo=False)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield engine
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await engine.dispose()


@pytest.fixture
async def db_session(db_engine):
    """Provide a DB session for the test. No rollback needed — engine is fresh per test."""
    TestSessionLocal = async_sessionmaker(
        bind=db_engine, class_=AsyncSession, expire_on_commit=False
    )
    async with TestSessionLocal() as session:
        yield session


@pytest.fixture
async def async_client(db_session: AsyncSession):
    """
    FastAPI test client that uses the test DB session instead of the real one.
    The app.dependency_overrides mechanism replaces get_db with a function
    that returns our test session.
    """
    async def override_get_db():
        yield db_session

    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as client:
        yield client
    app.dependency_overrides.clear()


@pytest.fixture
async def test_user(async_client: AsyncClient) -> dict:
    """Register a test user and return the response JSON."""
    response = await async_client.post(
        "/api/v1/auth/register",
        json={"email": "test@example.com", "password": "password123", "name": "Test User"},
    )
    assert response.status_code == 201
    return response.json()


@pytest.fixture
async def auth_headers(async_client: AsyncClient, test_user: dict) -> dict:
    """
    Log in as the test user and return Authorization headers.
    Usage in tests: response = await async_client.get("/api/v1/projects", headers=auth_headers)
    """
    response = await async_client.post(
        "/api/v1/auth/token",
        data={"username": "test@example.com", "password": "password123"},
    )
    assert response.status_code == 200
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
async def test_project(async_client: AsyncClient, auth_headers: dict) -> dict:
    """Create a test project and return the response JSON."""
    response = await async_client.post(
        "/api/v1/projects",
        json={"name": "Test Project", "description": "A test project"},
        headers=auth_headers,
    )
    # Note: this will fail until create_project is implemented (Level 1 exercise)
    assert response.status_code == 201
    return response.json()
