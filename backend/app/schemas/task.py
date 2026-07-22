# [LEVEL 2 - EXERCISE] Task Pydantic schemas
#
# TODO (REQ-03): Implement TaskCreate, TaskUpdate, TaskResponse, and BulkStatusUpdate schemas.
#
# Requirements:
#   TaskCreate:
#     - title: required, 1–200 chars
#     - description: optional text
#     - status: optional, defaults to "todo", must be one of TaskStatus enum values
#     - due_date: optional ISO 8601 date string (YYYY-MM-DD); validate with @field_validator
#
#   TaskUpdate:
#     - All fields optional (partial update pattern — same as ProjectUpdate)
#     - due_date: same validation as TaskCreate
#
#   TaskResponse:
#     - id, title, description, status, due_date, project_id, created_at, updated_at
#     - from_attributes=True so it can be built from a Task ORM object
#
#   BulkStatusUpdate:
#     - List of {id: str, status: TaskStatus} items
#     - Used by PATCH /projects/{project_id}/tasks (REQ-03-B-08)
#
# Learning objective: Pydantic @field_validator, Field constraints, enum validation.
# Reference: See app/schemas/auth.py for basic schema patterns.
#
# Tests: tests/test_tasks.py validates all schema edge cases.
# Run: pytest tests/test_tasks.py -v

from datetime import date, datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.task import TaskStatus


class TaskCreate(BaseModel):
    # TODO: Replace 'pass' with actual field definitions:
    #   title: str = Field(min_length=1, max_length=200)
    #   description: str | None = Field(default=None)
    #   status: TaskStatus = Field(default=TaskStatus.todo)
    #   due_date: date | None = Field(default=None)
    #
    # Then add the @field_validator for due_date:
    #
    #   @field_validator("due_date", mode="before")
    #   @classmethod
    #   def validate_due_date(cls, v: Any) -> date | None:
    #       if v is None:
    #           return None
    #       if isinstance(v, date):
    #           return v
    #       try:
    #           return datetime.strptime(v, "%Y-%m-%d").date()
    #       except (ValueError, TypeError):
    #           raise ValueError("due_date must be in YYYY-MM-DD format")
    title: str = Field(min_length=1, max_length=200)  # minimal stub for imports
    description: str | None = Field(default=None)
    status: TaskStatus = Field(default=TaskStatus.todo)
    due_date: date | None = Field(default=None)

    # TODO: Add @field_validator("due_date", mode="before") that accepts
    # None, a date object, or a "YYYY-MM-DD" string and raises ValueError otherwise.
    # Reference: Pydantic v2 docs — field_validator with mode="before"


class TaskUpdate(BaseModel):
    # TODO: All fields optional (partial update — same pattern as ProjectUpdate)
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = Field(default=None)
    status: TaskStatus | None = Field(default=None)
    due_date: date | None = Field(default=None)

    # TODO: Add @field_validator("due_date", mode="before") — same as TaskCreate


class TaskResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    # TODO: Define all response fields:
    # id, title, description, status, due_date, project_id, created_at, updated_at
    id: str
    title: str
    description: str | None
    status: TaskStatus
    due_date: date | None
    project_id: str
    created_at: datetime
    updated_at: datetime
    # TODO (REQ-04): Add tags: list[TagResponse] after implementing Tag model


class BulkStatusItem(BaseModel):
    id: str
    status: TaskStatus


class BulkStatusUpdate(BaseModel):
    # TODO: Define a 'tasks' field as a list of BulkStatusItem
    tasks: list[BulkStatusItem]
