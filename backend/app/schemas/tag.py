# [LEVEL 3 - SPEC] Tag Pydantic schemas
#
# TODO (REQ-04): Implement TagCreate and TagResponse schemas.
#
# Requirements:
#   TagCreate:
#     - name: required, max 50 chars
#     - color: required, must be a valid hex color string (#rrggbb format)
#       Validate with a @field_validator that checks the regex r'^#[0-9a-fA-F]{6}$'
#
#   TagResponse:
#     - id, name, color, owner_id
#     - from_attributes=True
#
# Learning objective: Regex-based @field_validator, re module.
# Reference: See app/schemas/task.py for @field_validator usage pattern.

from pydantic import BaseModel


class TagCreate(BaseModel):
    # TODO: Implement
    pass


class TagResponse(BaseModel):
    # TODO: Implement
    pass
