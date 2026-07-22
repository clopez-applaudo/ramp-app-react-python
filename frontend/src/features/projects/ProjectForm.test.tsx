// [LEVEL 1 - GUIDED] Project form tests
// These tests will fail until ProjectForm is implemented.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ProjectForm } from './ProjectForm'

vi.mock('../../hooks/useProjects', () => ({
  useCreateProject: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useProject: vi.fn(() => ({ data: undefined, isLoading: false })),
  useUpdateProject: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}))

function renderProjectForm(path = '/projects/new') {
  const queryClient = new QueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/projects/new" element={<ProjectForm />} />
          <Route path="/projects/:projectId/edit" element={<ProjectForm />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('ProjectForm', () => {
  it('should render name and description fields', () => {
    renderProjectForm()
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
  })

  it('should show validation error when name is empty', async () => {
    renderProjectForm()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /create|save/i }))
    expect(await screen.findByText(/name is required/i)).toBeInTheDocument()
  })

  it('should show "Edit Project" heading when editing', () => {
    renderProjectForm('/projects/abc-123/edit')
    expect(screen.getByText(/edit project/i)).toBeInTheDocument()
  })
})
