// [LEVEL 0 - REFERENCE] Shared TypeScript types
// These mirror the Pydantic response schemas from the backend.

export type User = {
  id: string
  email: string
  name: string
  created_at: string
}

export type Project = {
  id: string
  name: string
  description: string | null
  owner_id: string
  created_at: string
  updated_at: string
}

export type TaskStatus = 'todo' | 'in_progress' | 'done'

export type Task = {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  due_date: string | null
  project_id: string
  created_at: string
  updated_at: string
  tags: Tag[]
}

export type Tag = {
  id: string
  name: string
  color: string
  owner_id: string
}

export type AuthToken = {
  access_token: string
  token_type: string
}

// Form input types (what we SEND to the API — no id/timestamps)
export type ProjectCreate = {
  name: string
  description?: string
}

export type ProjectUpdate = {
  name?: string
  description?: string
}

export type TaskCreate = {
  title: string
  description?: string
  status?: TaskStatus
  due_date?: string
}

export type TaskUpdate = {
  title?: string
  description?: string
  status?: TaskStatus
  due_date?: string | null
}
