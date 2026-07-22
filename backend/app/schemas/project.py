# [LEVEL 1 - GUIDED] Project Pydantic schemas
#
# Learning objective: Separate schemas for Create, Update, and Response.
# This is the standard FastAPI pattern — never expose the ORM model directly.
# Compare with Laravel API Resources ($resource->only([...])).
#
# The split into separate classes means:
#   - ProjectCreate: fields the CLIENT sends when creating (no id, no timestamps)
#   - ProjectUpdate: fields the CLIENT can change (all optional for partial update)
#   - ProjectResponse: fields the SERVER sends back (includes id, timestamps)

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    description: str | None = Field(default=None, max_length=500)


class ProjectUpdate(BaseModel):
    # All fields are optional — this enables PATCH-style partial updates
    name: str | None = Field(default=None, min_length=1, max_length=100)
    description: str | None = Field(default=None, max_length=500)


class ProjectResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    description: str | None
    owner_id: str
    created_at: datetime
    updated_at: datetime
