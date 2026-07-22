# [LEVEL 1 - GUIDED] Projects endpoint tests
#
# These tests are written and must pass once you implement the TODO routes in
# app/routers/projects.py.
#
# Currently passing:  test_list_projects_returns_empty_array (GET is implemented)
# Currently failing:  all others (POST, GET by ID, PUT, DELETE not yet implemented)
#
# Run: pytest tests/test_projects.py -v
# Goal: all tests PASS after you implement the Level 1 TODOs.

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_list_projects_returns_empty_array(
    async_client: AsyncClient, auth_headers: dict
):
    """GET /projects with no projects returns an empty list."""
    response = await async_client.get("/api/v1/projects", headers=auth_headers)
    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.asyncio
async def test_list_projects_requires_auth(async_client: AsyncClient):
    response = await async_client.get("/api/v1/projects")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_create_project_returns_201(async_client: AsyncClient, auth_headers: dict):
    """POST /projects creates a project and returns 201 with the project data."""
    response = await async_client.post(
        "/api/v1/projects",
        json={"name": "My Project", "description": "A description"},
        headers=auth_headers,
    )
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "My Project"
    assert data["description"] == "A description"
    assert "id" in data
    assert "owner_id" in data
    assert "created_at" in data


@pytest.mark.asyncio
async def test_create_project_without_description(
    async_client: AsyncClient, auth_headers: dict
):
    response = await async_client.post(
        "/api/v1/projects",
        json={"name": "No Desc Project"},
        headers=auth_headers,
    )
    assert response.status_code == 201
    assert response.json()["description"] is None


@pytest.mark.asyncio
async def test_create_project_name_too_long_returns_422(
    async_client: AsyncClient, auth_headers: dict
):
    response = await async_client.post(
        "/api/v1/projects",
        json={"name": "x" * 101},
        headers=auth_headers,
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_get_project_returns_project(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.get(f"/api/v1/projects/{project_id}", headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["id"] == project_id


@pytest.mark.asyncio
async def test_get_project_not_found_returns_404(
    async_client: AsyncClient, auth_headers: dict
):
    response = await async_client.get(
        "/api/v1/projects/nonexistent-id", headers=auth_headers
    )
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_update_project_returns_updated_data(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.put(
        f"/api/v1/projects/{project_id}",
        json={"name": "Updated Name"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    assert response.json()["name"] == "Updated Name"
    # Description should be unchanged (partial update)
    assert response.json()["description"] == test_project["description"]


@pytest.mark.asyncio
async def test_delete_project_returns_204(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.delete(
        f"/api/v1/projects/{project_id}", headers=auth_headers
    )
    assert response.status_code == 204


@pytest.mark.asyncio
async def test_delete_project_removes_it(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    await async_client.delete(f"/api/v1/projects/{project_id}", headers=auth_headers)
    get_response = await async_client.get(
        f"/api/v1/projects/{project_id}", headers=auth_headers
    )
    assert get_response.status_code == 404
