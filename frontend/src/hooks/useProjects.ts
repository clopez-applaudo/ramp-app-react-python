// [LEVEL 1 - GUIDED] TanStack Query hooks for projects
//
// Learning objective: TanStack Query replaces the Vue3 pattern of:
//   const projects = ref([])
//   const isLoading = ref(true)
//   onMounted(async () => { projects.value = await fetchProjects() })
//
// With a single useQuery call that handles caching, loading, error, and refetching.
//
// Key concepts:
//   queryKey: an array that uniquely identifies this query. If any value changes,
//             the query re-fetches. Think of it as the dependency array for data fetching.
//   queryFn:  async function that fetches and returns the data
//   staleTime: how long cached data is considered fresh (no re-fetch during this period)
//
//   useMutation: for POST/PUT/DELETE operations
//   onSuccess:   called after a successful mutation — used to invalidate the cache

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  fetchProjects,
  fetchProject,
  createProject as _createProject,
  updateProject as _updateProject,
  deleteProject,
} from '../api/projects'
import type { ProjectCreate, ProjectUpdate } from '../types'

export const projectKeys = {
  all: ['projects'] as const,
  detail: (id: string) => ['projects', id] as const,
}

export function useProjects() {
  return useQuery({
    queryKey: projectKeys.all,
    queryFn: fetchProjects,
  })
}

export function useProject(id: string) {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: () => fetchProject(id),
    enabled: !!id,
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()

  // TODO (REQ-02-F-02): Complete this mutation.
  // Steps:
  //   1. Call _createProject(data) in the mutationFn
  //   2. In onSuccess, invalidate the 'projects' query so the list refetches
  //      Hint: queryClient.invalidateQueries({ queryKey: projectKeys.all })
  //
  // Reference: See useDeleteProject below for the invalidation pattern.
  return useMutation({
    mutationFn: (data: ProjectCreate) => {
      // TODO: replace with _createProject(data)
      void queryClient
      void data
      throw new Error('useCreateProject not implemented yet')
    },
    onSuccess: () => {
      // TODO: invalidate projects list
    },
  })
}

export function useUpdateProject() {
  const queryClient = useQueryClient()
  // TODO: Similar pattern to useCreateProject — call _updateProject, invalidate both
  // the list (projectKeys.all) and the detail (projectKeys.detail(id))
  return useMutation({
    mutationFn: (params: { id: string; data: ProjectUpdate }) => {
      // TODO: replace with _updateProject(params.id, params.data)
      void params
      throw new Error('useUpdateProject not implemented yet')
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all })
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(variables.id) })
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () => {
      // After deleting, the project list is stale — invalidate it to trigger a refetch
      queryClient.invalidateQueries({ queryKey: projectKeys.all })
    },
  })
}
