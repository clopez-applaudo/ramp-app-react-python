# [LEVEL 0 - REFERENCE] Auth endpoint tests — all should pass immediately
#
# Learning objective: pytest async tests, TestClient pattern, assertion style.
#
# Run: pytest tests/test_auth.py -v
# Expected: all tests PASS

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_register_user_returns_201(async_client: AsyncClient):
    response = await async_client.post(
        "/api/v1/auth/register",
        json={"email": "new@example.com", "password": "password123", "name": "New User"},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "new@example.com"
    assert data["name"] == "New User"
    assert "id" in data
    assert "hashed_password" not in data  # never expose password hash


@pytest.mark.asyncio
async def test_register_duplicate_email_returns_409(async_client: AsyncClient):
    payload = {"email": "dup@example.com", "password": "password123", "name": "Dup"}
    await async_client.post("/api/v1/auth/register", json=payload)
    response = await async_client.post("/api/v1/auth/register", json=payload)
    assert response.status_code == 409


@pytest.mark.asyncio
async def test_register_short_password_returns_422(async_client: AsyncClient):
    response = await async_client.post(
        "/api/v1/auth/register",
        json={"email": "x@x.com", "password": "short", "name": "X"},
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_login_returns_access_token(async_client: AsyncClient, test_user: dict):
    response = await async_client.post(
        "/api/v1/auth/token",
        data={"username": "test@example.com", "password": "password123"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


@pytest.mark.asyncio
async def test_login_wrong_password_returns_401(async_client: AsyncClient, test_user: dict):
    response = await async_client.post(
        "/api/v1/auth/token",
        data={"username": "test@example.com", "password": "wrongpassword"},
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_login_unknown_email_returns_401(async_client: AsyncClient):
    response = await async_client.post(
        "/api/v1/auth/token",
        data={"username": "nobody@example.com", "password": "password123"},
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_me_returns_current_user(async_client: AsyncClient, auth_headers: dict):
    response = await async_client.get("/api/v1/auth/me", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"


@pytest.mark.asyncio
async def test_get_me_without_token_returns_401(async_client: AsyncClient):
    response = await async_client.get("/api/v1/auth/me")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_me_with_invalid_token_returns_401(async_client: AsyncClient):
    response = await async_client.get(
        "/api/v1/auth/me", headers={"Authorization": "Bearer invalid.token.here"}
    )
    assert response.status_code == 401
