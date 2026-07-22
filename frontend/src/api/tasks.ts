// [LEVEL 2 - EXERCISE] Tasks API calls
//
// TODO (REQ-03): Implement all task API functions.
//
// Functions to implement:
//   fetchTasks(projectId)        → GET /projects/:projectId/tasks
//   createTask(projectId, data)  → POST /projects/:projectId/tasks
//   updateTask(projectId, taskId, data) → PUT /projects/:projectId/tasks/:taskId
//   deleteTask(projectId, taskId) → DELETE /projects/:projectId/tasks/:taskId
//   bulkUpdateStatus(projectId, updates) → PATCH /projects/:projectId/tasks
//
// Pattern: same as projects.ts above. Use apiClient from './client'.
// Types: import from '../types' — Task, TaskCreate, TaskUpdate
//
// Tests: src/features/tasks/TaskForm.test.tsx and TaskList.test.tsx
//        will mock these functions via vi.mock('../../../api/tasks')

import type { Task, TaskCreate, TaskUpdate } from '../types'

export async function fetchTasks(_projectId: string): Promise<Task[]> {
  // TODO: implement
  throw new Error('fetchTasks not implemented yet')
}

export async function createTask(_projectId: string, _data: TaskCreate): Promise<Task> {
  // TODO: implement
  throw new Error('createTask not implemented yet')
}

export async function updateTask(
  _projectId: string,
  _taskId: string,
  _data: TaskUpdate
): Promise<Task> {
  // TODO: implement
  throw new Error('updateTask not implemented yet')
}

export async function deleteTask(_projectId: string, _taskId: string): Promise<void> {
  // TODO: implement
  throw new Error('deleteTask not implemented yet')
}

export async function bulkUpdateStatus(
  _projectId: string,
  _updates: Array<{ id: string; status: string }>
): Promise<Task[]> {
  // TODO: implement
  throw new Error('bulkUpdateStatus not implemented yet')
}
