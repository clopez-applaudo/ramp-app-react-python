# [LEVEL 1 - GUIDED] Projects router — GET /projects implemented as reference
#
# TODO: Implement the remaining routes marked with TODO below.
# Tests: tests/test_projects.py — run `pytest tests/test_projects.py -v` to check progress.
#
# Reference pattern for each route:
#   1. Extract current_user from Depends(get_current_user)
#   2. Query/mutate using AsyncSession (db)
#   3. Return Pydantic response model (FastAPI serializes automatically)
#   4. Raise HTTPException for error cases (404, 403, 409)
#
# See routers/auth.py for a complete reference implementation.

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.project import Project
from app.models.user import User
from app.schemas.project import ProjectCreate, ProjectResponse, ProjectUpdate

router = APIRouter(prefix="/projects", tags=["projects"])


@router.get("", response_model=list[ProjectResponse])
async def list_projects(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """[LEVEL 1 - REFERENCE] List all projects owned by the current user."""
    result = await db.execute(
        select(Project).where(Project.owner_id == current_user.id)
    )
    return result.scalars().all()


@router.post("", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
async def create_project(
    project_data: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 1 - TODO] Create a new project.

    Steps:
      1. Create a Project instance using project_data fields and current_user.id as owner_id
      2. Add to session and commit
      3. Refresh to get DB-generated fields (id, created_at, updated_at)
      4. Return the project (FastAPI will serialize via ProjectResponse)

    Hint: See routers/auth.py register() for the exact same pattern with User.
    """
    # TODO: Implement this route
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 1 - TODO] Get a single project by ID.

    Steps:
      1. Query Project by project_id
      2. If not found OR project.owner_id != current_user.id → raise 404
         (Do NOT return 403 — leaking resource existence is a security risk)
      3. Return the project

    Hint: Use scalar_one_or_none() to get a single result or None.
    """
    # TODO: Implement this route
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.put("/{project_id}", response_model=ProjectResponse)
async def update_project(
    project_id: str,
    project_data: ProjectUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 1 - TODO] Update a project's name and/or description.

    Steps:
      1. Fetch the project (same ownership check as get_project)
      2. Update only the fields provided in project_data (use model_dump(exclude_unset=True))
      3. Commit and refresh
      4. Return updated project

    Hint: model_dump(exclude_unset=True) returns only fields the client actually sent,
    enabling partial updates without overwriting fields with None.
    """
    # TODO: Implement this route
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_project(
    project_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    [LEVEL 1 - TODO] Delete a project (cascade deletes all tasks).

    Steps:
      1. Fetch and verify ownership (same as get_project)
      2. await db.delete(project)
      3. await db.commit()
      4. Return nothing (204 No Content)

    Note: The cascade is defined in the Project model via cascade="all, delete-orphan"
    on the tasks relationship — SQLAlchemy handles it automatically.
    """
    # TODO: Implement this route
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail="Not implemented yet")
