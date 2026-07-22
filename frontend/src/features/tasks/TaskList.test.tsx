// [LEVEL 2 - EXERCISE] TaskList tests — DO NOT MODIFY
// These tests must pass when you implement TaskList.tsx and useTasks.ts
//
// Run: npm run test -- TaskList
// Initial state: FAILING
// Success state: all PASS

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TaskList } from './TaskList'
import type { Task } from '../../types'

vi.mock('../../hooks/useTasks', () => ({
  useTasks: vi.fn(),
  useUpdateTask: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useDeleteTask: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useCreateTask: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}))

import { useTasks } from '../../hooks/useTasks'

const mockTasks: Task[] = [
  { id: 't1', title: 'Write tests', status: 'todo', description: null, due_date: null, project_id: 'p1', created_at: '', updated_at: '', tags: [] },
  { id: 't2', title: 'Implement feature', status: 'in_progress', description: null, due_date: null, project_id: 'p1', created_at: '', updated_at: '', tags: [] },
  { id: 't3', title: 'Deploy', status: 'done', description: null, due_date: null, project_id: 'p1', created_at: '', updated_at: '', tags: [] },
]

function renderTaskList(projectId = 'p1') {
  const queryClient = new QueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[`/projects/${projectId}`]}>
        <Routes>
          <Route path="/projects/:projectId" element={<TaskList />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('TaskList', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('should render loading state while fetching', () => {
    vi.mocked(useTasks).mockReturnValue({ data: undefined, isLoading: true, error: null } as unknown as ReturnType<typeof useTasks>)
    const { container } = renderTaskList()
    expect(container.querySelector('.animate-spin')).toBeInTheDocument()
  })

  it('should group tasks by status column', () => {
    vi.mocked(useTasks).mockReturnValue({ data: mockTasks, isLoading: false, error: null } as unknown as ReturnType<typeof useTasks>)
    renderTaskList()
    // Column headers
    expect(screen.getByText('To Do')).toBeInTheDocument()
    expect(screen.getByText('In Progress')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()
    // Tasks in correct columns
    expect(screen.getByText('Write tests')).toBeInTheDocument()
    expect(screen.getByText('Implement feature')).toBeInTheDocument()
    expect(screen.getByText('Deploy')).toBeInTheDocument()
  })

  it('should show empty state when no tasks exist', () => {
    vi.mocked(useTasks).mockReturnValue({ data: [], isLoading: false, error: null } as unknown as ReturnType<typeof useTasks>)
    renderTaskList()
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument()
  })

  it('should call useTasks with the projectId from route params', () => {
    vi.mocked(useTasks).mockReturnValue({ data: [], isLoading: false, error: null } as unknown as ReturnType<typeof useTasks>)
    renderTaskList('project-abc')
    expect(useTasks).toHaveBeenCalledWith('project-abc')
  })

  it('should show an Add Task button', () => {
    vi.mocked(useTasks).mockReturnValue({ data: [], isLoading: false, error: null } as unknown as ReturnType<typeof useTasks>)
    renderTaskList()
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument()
  })

  it('should open task form when Add Task is clicked', async () => {
    vi.mocked(useTasks).mockReturnValue({ data: [], isLoading: false, error: null } as unknown as ReturnType<typeof useTasks>)
    renderTaskList()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /add task/i }))
    // The TaskForm should become visible
    expect(screen.getByLabelText(/task title/i)).toBeInTheDocument()
  })
})
