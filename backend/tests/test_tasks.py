# [LEVEL 2 - EXERCISE] Task endpoint tests — these MUST ALL PASS after you implement
# app/routers/tasks.py and app/schemas/task.py
#
# Do NOT modify these tests. Your implementation must satisfy them as written.
#
# Run: pytest tests/test_tasks.py -v
# Initial state: all FAIL (routes return 501 Not Implemented)
# Success state: all PASS
#
# Key concepts tested here:
#   - REQ-03-B-01 to REQ-03-B-08
#   - Async route handlers with AsyncSession
#   - Pydantic validation (422 responses)
#   - Ownership verification (tasks belong to a project, project belongs to user)
#   - Partial updates (only sent fields changed)
#   - Enum validation for TaskStatus
#   - Date validation for due_date

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_list_tasks_returns_empty_array(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.get(
        f"/api/v1/projects/{project_id}/tasks", headers=auth_headers
    )
    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.asyncio
async def test_list_tasks_requires_auth(async_client: AsyncClient, test_project: dict):
    project_id = test_project["id"]
    response = await async_client.get(f"/api/v1/projects/{project_id}/tasks")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_create_task_returns_201(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "My First Task", "description": "Task description"},
        headers=auth_headers,
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "My First Task"
    assert data["status"] == "todo"  # default status
    assert data["project_id"] == project_id
    assert "id" in data


@pytest.mark.asyncio
async def test_create_task_with_status(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "In Progress Task", "status": "in_progress"},
        headers=auth_headers,
    )
    assert response.status_code == 201
    assert response.json()["status"] == "in_progress"


@pytest.mark.asyncio
async def test_create_task_invalid_status_returns_422(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Task", "status": "invalid_status"},
        headers=auth_headers,
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_create_task_empty_title_returns_422(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": ""},
        headers=auth_headers,
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_create_task_title_too_long_returns_422(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "x" * 201},
        headers=auth_headers,
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_create_task_with_valid_due_date(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Task with date", "due_date": "2026-12-31"},
        headers=auth_headers,
    )
    assert response.status_code == 201
    assert response.json()["due_date"] == "2026-12-31"


@pytest.mark.asyncio
async def test_create_task_invalid_due_date_returns_422(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Task", "due_date": "not-a-date"},
        headers=auth_headers,
    )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_update_task_partial(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    # Create a task first
    create_resp = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Original Title", "status": "todo"},
        headers=auth_headers,
    )
    task_id = create_resp.json()["id"]

    # Update only the status
    response = await async_client.put(
        f"/api/v1/projects/{project_id}/tasks/{task_id}",
        json={"status": "done"},
        headers=auth_headers,
    )
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "done"
    assert data["title"] == "Original Title"  # unchanged


@pytest.mark.asyncio
async def test_delete_task_returns_204(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    create_resp = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "To Delete"},
        headers=auth_headers,
    )
    task_id = create_resp.json()["id"]
    response = await async_client.delete(
        f"/api/v1/projects/{project_id}/tasks/{task_id}", headers=auth_headers
    )
    assert response.status_code == 204


@pytest.mark.asyncio
async def test_list_tasks_from_nonexistent_project_returns_404(
    async_client: AsyncClient, auth_headers: dict
):
    response = await async_client.get(
        "/api/v1/projects/nonexistent-id/tasks", headers=auth_headers
    )
    assert response.status_code == 404


@pytest.mark.asyncio
@pytest.mark.parametrize("status_value,expected_code", [
    ("todo", 201),
    ("in_progress", 201),
    ("done", 201),
    ("INVALID", 422),
    ("pending", 422),
    ("", 422),
])
async def test_task_status_enum_validation(
    async_client: AsyncClient,
    auth_headers: dict,
    test_project: dict,
    status_value: str,
    expected_code: int,
):
    """
    Parametrize example — runs this test 6 times with different status values.
    Learning objective: @pytest.mark.parametrize — the Python equivalent of
    PHPUnit's @dataProvider.
    """
    project_id = test_project["id"]
    response = await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Parametrized Task", "status": status_value},
        headers=auth_headers,
    )
    assert response.status_code == expected_code


@pytest.mark.asyncio
async def test_bulk_status_update(
    async_client: AsyncClient, auth_headers: dict, test_project: dict
):
    project_id = test_project["id"]
    # Create two tasks
    t1 = (await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Task 1"},
        headers=auth_headers,
    )).json()
    t2 = (await async_client.post(
        f"/api/v1/projects/{project_id}/tasks",
        json={"title": "Task 2"},
        headers=auth_headers,
    )).json()

    response = await async_client.patch(
        f"/api/v1/projects/{project_id}/tasks",
        json={"tasks": [
            {"id": t1["id"], "status": "done"},
            {"id": t2["id"], "status": "in_progress"},
        ]},
        headers=auth_headers,
    )
    assert response.status_code == 200
    statuses = {t["id"]: t["status"] for t in response.json()}
    assert statuses[t1["id"]] == "done"
    assert statuses[t2["id"]] == "in_progress"
