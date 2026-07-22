# [LEVEL 3 - SPEC] Tag endpoint tests — not yet written
#
# TODO (REQ-04): Write these tests BEFORE implementing the tag routes (TDD).
#
# Tests to write:
#   test_create_tag_returns_201
#     - POST /api/v1/tags with {name: "Bug", color: "#ff0000"}
#     - Assert 201, assert response has id, name, color, owner_id
#
#   test_create_tag_invalid_color_returns_422
#     - POST /api/v1/tags with {name: "Bug", color: "red"}  (not a hex string)
#     - Assert 422
#
#   test_list_tags_returns_user_tags
#     - Create 2 tags, GET /api/v1/tags
#     - Assert list contains both tags
#
#   test_attach_tag_to_task
#     - Create a tag and a task (use test_project + create a task)
#     - POST /api/v1/tasks/{task_id}/tags/{tag_id}
#     - Assert 204
#     - GET the task's project tasks and verify the tag is in the tags array
#
#   test_detach_tag_from_task
#     - Attach a tag, then DELETE /api/v1/tasks/{task_id}/tags/{tag_id}
#     - Assert 204
#     - Verify tag no longer in task's tags array
#
#   test_tags_not_shared_between_users
#     - Create a second user and their auth headers
#     - Create a tag as user 1
#     - GET /api/v1/tags as user 2
#     - Assert the tag is NOT in user 2's list
#
# Learning objective: Write the tests first, then implement models + routes + schemas.
# This is the full TDD cycle: Red → Green → Refactor.
