# [LEVEL 1 - GUIDED] Task SQLAlchemy model
#
# Learning objective: Enum columns, nullable fields, many-to-many via association table.
# The TaskStatus enum maps to a DB check constraint (SQLite) or native ENUM (PostgreSQL).

import enum
import uuid
from datetime import date, datetime

from sqlalchemy import Date, Enum, ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class TaskStatus(str, enum.Enum):
    """
    str + enum.Enum combination lets Pydantic serialize this as a plain string ("todo")
    instead of "TaskStatus.todo". This is the standard FastAPI pattern.
    """
    todo = "todo"
    in_progress = "in_progress"
    done = "done"


class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    status: Mapped[TaskStatus] = mapped_column(
        Enum(TaskStatus), default=TaskStatus.todo, nullable=False
    )
    due_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    project_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("projects.id", ondelete="CASCADE"), nullable=False
    )
    created_at: Mapped[datetime] = mapped_column(default=func.now())
    updated_at: Mapped[datetime] = mapped_column(default=func.now(), onupdate=func.now())

    project: Mapped["Project"] = relationship("Project", back_populates="tasks")  # noqa: F821
    # TODO (REQ-04): Uncomment this after implementing Tag.tasks in models/tag.py
    # tags: Mapped[list["Tag"]] = relationship(
    #     "Tag",
    #     secondary="task_tags",
    #     back_populates="tasks",
    # )
