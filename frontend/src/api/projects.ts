// [LEVEL 1 - GUIDED] Projects API calls
import { apiClient } from './client'
import type { Project, ProjectCreate, ProjectUpdate } from '../types'

export async function fetchProjects(): Promise<Project[]> {
  const response = await apiClient.get<Project[]>('/projects')
  return response.data
}

export async function fetchProject(id: string): Promise<Project> {
  const response = await apiClient.get<Project>(`/projects/${id}`)
  return response.data
}

// TODO (REQ-02-F): Implement createProject, updateProject, deleteProject
// Hint: POST /projects, PUT /projects/:id, DELETE /projects/:id
// These follow the exact same pattern as fetchProjects above.

export async function createProject(_data: ProjectCreate): Promise<Project> {
  // TODO: implement
  throw new Error('createProject not implemented yet')
}

export async function updateProject(_id: string, _data: ProjectUpdate): Promise<Project> {
  // TODO: implement
  throw new Error('updateProject not implemented yet')
}

export async function deleteProject(_id: string): Promise<void> {
  // TODO: implement
  throw new Error('deleteProject not implemented yet')
}
