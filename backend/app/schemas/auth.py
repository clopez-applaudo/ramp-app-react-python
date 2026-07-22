# [LEVEL 0 - REFERENCE] Auth Pydantic schemas
#
# Learning objective: Pydantic v2 is the validation layer — it's the Python equivalent
# of PHP Laravel Form Requests, but more powerful and used for both input AND output.
#
# Key concepts:
#   - BaseModel defines the "shape" of data going in and out of the API
#   - Field(...) is required; Field(None) or Field(default=...) is optional
#   - model_config = ConfigDict(from_attributes=True) allows building a schema from
#     an ORM object: UserResponse.model_validate(user_orm_object)
#   - Pydantic validates types strictly — "abc" for an int field raises ValidationError,
#     unlike PHP which would silently coerce it

from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    name: str = Field(min_length=1, max_length=100)


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    email: str
    name: str
    created_at: datetime


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: str | None = None
