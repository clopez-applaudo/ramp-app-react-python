// [LEVEL 2 - EXERCISE] TaskForm tests — DO NOT MODIFY
// These tests must pass when you implement TaskForm.tsx
//
// Run: npm run test -- TaskForm
// Initial state: FAILING
// Success state: all PASS

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TaskForm } from './TaskForm'
import type { Task } from '../../types'

vi.mock('../../hooks/useTasks', () => ({
  useCreateTask: vi.fn(() => ({
    mutate: vi.fn((_data, options) => {
      // Simulate successful creation
      const newTask: Task = {
        id: 'new-task-1',
        title: 'Test Task',
        description: null,
        status: 'todo',
        due_date: null,
        project_id: 'p1',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        tags: [],
      }
      options?.onSuccess?.(newTask)
    }),
    isPending: false,
  })),
}))

function renderTaskForm(onSuccess = vi.fn(), onCancel = vi.fn()) {
  const queryClient = new QueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <TaskForm projectId="p1" onSuccess={onSuccess} onCancel={onCancel} />
    </QueryClientProvider>
  )
}

describe('TaskForm', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('should render title, description, status, and due_date fields', () => {
    renderTaskForm()
    expect(screen.getByLabelText(/task title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/due date/i)).toBeInTheDocument()
  })

  it('should show validation error when title is empty', async () => {
    renderTaskForm()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /add task|create|save/i }))
    expect(await screen.findByText(/title is required/i)).toBeInTheDocument()
  })

  it('should submit form with valid data and call onSuccess callback', async () => {
    const onSuccess = vi.fn()
    renderTaskForm(onSuccess)
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/task title/i), 'My New Task')
    await user.click(screen.getByRole('button', { name: /add task|create|save/i }))
    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledWith(
        expect.objectContaining({ title: expect.any(String) })
      )
    })
  })

  it('should reset form after successful submission', async () => {
    renderTaskForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/task title/i), 'A Task')
    await user.click(screen.getByRole('button', { name: /add task|create|save/i }))
    await waitFor(() => {
      expect(screen.getByLabelText(/task title/i)).toHaveValue('')
    })
  })

  it('should call onCancel when cancel button is clicked', async () => {
    const onCancel = vi.fn()
    renderTaskForm(vi.fn(), onCancel)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /cancel/i }))
    expect(onCancel).toHaveBeenCalled()
  })

  it('should default status to "todo"', () => {
    renderTaskForm()
    const statusSelect = screen.getByLabelText(/status/i) as HTMLSelectElement
    expect(statusSelect.value).toBe('todo')
  })
})
