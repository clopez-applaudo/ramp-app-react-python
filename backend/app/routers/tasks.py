# [LEVEL 2 - EXERCISE] Tasks router — all routes are empty stubs
#
# Your goal: Implement all routes until tests/test_tasks.py passes completely.
# Run: pytest tests/test_tasks.py -v
#
# Before implementing, READ:
#   - app/routers/auth.py      (Level 0 reference — route patterns)
#   - app/routers/projects.py  (Level 1 reference — ownership checks, CRUD patterns)
#   - app/schemas/task.py      (Level 2 — you need to implement schemas first)
#   - app/models/task.py       (Level 1 — Task model and TaskStatus enum)
#
# Key async SQLAlchemy patterns you will need:
#   SELECT:  result = await db.execute(select(Task).where(...))
#            tasks = result.scalars().all()   # list
#            task  = result.scalar_one_or_none()  # single or None
#   INSERT:  db.add(task); await db.commit(); await db.refresh(task)
#   UPDATE:  task.field = new_value; await db.commit(); await db.refresh(task)
#   DELETE:  await db.delete(task); await db.commit()
#
# Important: Always verify that the parent project belongs to current_user BEFORE
# operating on its tasks. Otherwise a user could access another user's tasks.

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.project import Project
from app.models.task import Task
from app.models.user import User
from app.schemas.task import BulkStatusUpdate, TaskCreate, TaskResponse, TaskUpdate

router = APIRouter(prefix="/projects/{project_id}/tasks", tags=["tasks"])


async def _get_project_for_user(
    project_id: str, user_id: str, db: AsyncSession
) -> Project:
    """
    Helper: Fetch a project by ID, verifying ownership.
    Raises 404 if not found or not owned by user.

    TODO: Implement this helper — it will be used by all task routes.
    """
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.get("", response_model=list[TaskResponse])
async def list_tasks(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 2 - EXERCISE] List all tasks for a project.

    Steps:
      1. Verify the project exists and belongs to current_user (use _get_project_for_user)
      2. Query all Task records where task.project_id == project_id
      3. Return the list
    """
    # TODO: Implement
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.post("", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    project_id: str,
    task_data: TaskCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 2 - EXERCISE] Create a new task in a project.

    Steps:
      1. Verify project ownership
      2. Create Task instance from task_data + project_id
      3. Commit and refresh
      4. Return created task
    """
    # TODO: Implement
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.put("/{task_id}", response_model=TaskResponse)
async def update_task(
    project_id: str,
    task_id: str,
    task_data: TaskUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 2 - EXERCISE] Update a task. Partial update — only sent fields are changed.

    Steps:
      1. Verify project ownership
      2. Fetch task by task_id AND project_id (a task must belong to the project)
      3. Apply updates using model_dump(exclude_unset=True)
      4. Commit and refresh
      5. Return updated task
    """
    # TODO: Implement
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    project_id: str,
    task_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 2 - EXERCISE] Delete a task.

    Steps:
      1. Verify project ownership
      2. Fetch task (must belong to project)
      3. Delete and commit
    """
    # TODO: Implement
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.patch("", response_model=list[TaskResponse])
async def bulk_update_status(
    project_id: str,
    update_data: BulkStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 2 - EXERCISE] Bulk update task statuses.
    REQ-03-B-08: PATCH /projects/{project_id}/tasks with list of {id, status}.

    Steps:
      1. Verify project ownership
      2. For each item in update_data.tasks:
         - Fetch the task (must belong to this project)
         - Update status
      3. Commit all changes at once (single commit for atomicity)
      4. Return updated tasks

    Note: If any task_id is not found or doesn't belong to the project, skip it
    (partial success). The response returns only the successfully updated tasks.
    """
    # TODO: Implement
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")
