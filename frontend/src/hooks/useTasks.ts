// [LEVEL 2 - EXERCISE] TanStack Query hooks for tasks
//
// TODO (REQ-03): Implement all task query hooks.
//
// Hooks to implement:
//   useTasks(projectId)        → useQuery wrapping fetchTasks(projectId)
//   useCreateTask(projectId)   → useMutation + invalidate tasks list on success
//   useUpdateTask(projectId)   → useMutation + invalidate tasks list + optimistic update
//   useDeleteTask(projectId)   → useMutation + invalidate tasks list
//   useBulkUpdateStatus(projectId) → useMutation for bulk status PATCH
//
// Key learning — REQ-03-F-01:
//   The queryKey for tasks should include the projectId:
//     queryKey: ['tasks', projectId]
//   When projectId changes (navigating between projects), TanStack Query
//   automatically fetches data for the new projectId.
//   This replaces the Vue3 pattern of: watch(projectId, () => fetchTasks())
//
// Key learning — REQ-03-F-05 (optimistic updates):
//   For useUpdateTask, implement optimistic status change:
//     onMutate: immediately update the cache before the API call
//     onError: roll back the cache to the previous value
//     onSettled: always refetch to ensure consistency
//   Reference: https://tanstack.com/query/v5/docs/react/guides/optimistic-updates
//
// Reference: see hooks/useProjects.ts for the mutation + invalidation pattern.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchTasks, createTask, updateTask, deleteTask, bulkUpdateStatus } from '../api/tasks'
import type { Task, TaskCreate, TaskUpdate } from '../types'

export const taskKeys = {
  all: (projectId: string) => ['tasks', projectId] as const,
  detail: (projectId: string, taskId: string) => ['tasks', projectId, taskId] as const,
}

export function useTasks(projectId: string) {
  // TODO: Remove `enabled: false` and implement fetchTasks in api/tasks.ts
  return useQuery({
    queryKey: taskKeys.all(projectId),
    queryFn: () => fetchTasks(projectId),
    enabled: false, // TODO: change to `enabled: !!projectId` when fetchTasks is implemented
  })
}

export function useCreateTask(projectId: string) {
  const queryClient = useQueryClient()
  // TODO: implement — in onSuccess, call:
  //   queryClient.invalidateQueries({ queryKey: taskKeys.all(projectId) })
  return useMutation({
    mutationFn: (data: TaskCreate) => createTask(projectId, data),
    onSuccess: () => { void queryClient },
  })
}

export function useUpdateTask(projectId: string) {
  const queryClient = useQueryClient()
  // TODO: implement with optimistic update (REQ-03-F-05)
  return useMutation({
    mutationFn: (params: { taskId: string; data: TaskUpdate }) =>
      updateTask(projectId, params.taskId, params.data),
    onSuccess: () => { void queryClient },
  })
}

export function useDeleteTask(projectId: string) {
  const queryClient = useQueryClient()
  // TODO: implement — in onSuccess, invalidate taskKeys.all(projectId)
  return useMutation({
    mutationFn: (taskId: string) => deleteTask(projectId, taskId),
    onSuccess: () => { void queryClient },
  })
}

export function useBulkUpdateStatus(projectId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (updates: Array<{ id: string; status: string }>) =>
      bulkUpdateStatus(projectId, updates),
    onSuccess: () => { void queryClient },
  })
}

export type { Task, TaskCreate, TaskUpdate }
