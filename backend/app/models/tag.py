# [LEVEL 3 - SPEC] Tag model and association table
#
# TODO (REQ-04): Complete this model.
#
# The minimal structure (id, owner_id FK) is pre-defined so the rest of the app
# can import correctly while you work on Levels 0–2.
#
# What you need to add:
#   - name: Mapped[str] = mapped_column(String(50), nullable=False)
#   - color: Mapped[str] = mapped_column(String(7), nullable=False)
#     Add a Python @property or @field_validator in the schema to validate hex format
#   - relationships: owner (→ User), tasks (many-to-many via task_tags)
#
# Learning objective: SQLAlchemy many-to-many with an explicit association table.
# Use sqlalchemy.Table for the association table (not a mapped class).
# Reference: https://docs.sqlalchemy.org/en/20/orm/basic_relationships.html#many-to-many
#
# Test file: tests/test_tags.py (write the tests first — Level 3 TDD)

import uuid

from sqlalchemy import Column, ForeignKey, String, Table
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base

# Association table — maps tasks to tags (many-to-many)
task_tags = Table(
    "task_tags",
    Base.metadata,
    Column("task_id", String(36), ForeignKey("tasks.id", ondelete="CASCADE"), primary_key=True),
    Column("tag_id", String(36), ForeignKey("tags.id", ondelete="CASCADE"), primary_key=True),
)


class Tag(Base):
    __tablename__ = "tags"

    # Pre-defined so foreign key relationships resolve during import
    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    owner_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )

    # TODO: Add these columns:
    #   name: Mapped[str] = mapped_column(String(50), nullable=False)
    #   color: Mapped[str] = mapped_column(String(7), nullable=False)

    # TODO: Add these relationships:
    #   owner: Mapped["User"] = relationship("User", back_populates="tags")
    #   tasks: Mapped[list["Task"]] = relationship(
    #       "Task", secondary="task_tags", back_populates="tags"
    #   )

    def __repr__(self) -> str:
        return f"<Tag id={self.id}>"
