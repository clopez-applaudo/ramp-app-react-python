# [LEVEL 3 - SPEC] Tags router — not yet implemented
#
# TODO (REQ-04): Implement all tag routes after completing Level 2 tasks.
#
# Routes to implement:
#   GET    /api/v1/tags                           → list user's tags
#   POST   /api/v1/tags                           → create a tag
#   POST   /api/v1/tasks/{task_id}/tags/{tag_id}  → attach tag to task
#   DELETE /api/v1/tasks/{task_id}/tags/{tag_id}  → detach tag from task
#
# Before implementing:
#   1. Complete the Tag model in app/models/tag.py
#   2. Complete the TagCreate/TagResponse schemas in app/schemas/tag.py
#   3. Write tests in tests/test_tags.py (TDD — write tests first)
#
# Key learning: many-to-many operations with SQLAlchemy
#   To attach a tag:  task.tags.append(tag); await db.commit()
#   To detach a tag:  task.tags.remove(tag); await db.commit()
#   You need to load task.tags eagerly to use .append()/.remove():
#     from sqlalchemy.orm import selectinload
#     result = await db.execute(
#         select(Task).options(selectinload(Task.tags)).where(Task.id == task_id)
#     )

from fastapi import APIRouter

router = APIRouter(tags=["tags"])

# TODO: Implement tag routes here
