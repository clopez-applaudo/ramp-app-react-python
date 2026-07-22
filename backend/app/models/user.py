# [LEVEL 0 - REFERENCE] User SQLAlchemy model
#
# Learning objective: SQLAlchemy 2.0 declarative models with type annotations.
# Compare with Eloquent's model class — key differences:
#   - Columns are defined as class attributes with Mapped[] type hints
#   - No $fillable/$guarded — protection happens in schemas (Pydantic), not models
#   - No magic __get/__set — use @property for computed attributes
#   - Relationships use relationship() with back_populates for bidirectional access

import uuid
from datetime import datetime

from sqlalchemy import String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    hashed_password: Mapped[str] = mapped_column(String, nullable=False)
    created_at: Mapped[datetime] = mapped_column(default=func.now())

    # Relationships — these are not columns; they enable Python-level navigation
    # e.g.: user.projects  →  list of Project objects (lazy-loaded by default)
    projects: Mapped[list["Project"]] = relationship(  # noqa: F821
        "Project", back_populates="owner", cascade="all, delete-orphan"
    )
    # TODO (REQ-04): Uncomment this after implementing Tag.owner in models/tag.py
    # tags: Mapped[list["Tag"]] = relationship(
    #     "Tag", back_populates="owner", cascade="all, delete-orphan"
    # )
