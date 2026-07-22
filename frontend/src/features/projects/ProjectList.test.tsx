// [LEVEL 1 - GUIDED] Project list tests
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ProjectList } from './ProjectList'

vi.mock('../../hooks/useProjects', () => ({
  useProjects: vi.fn(),
  useDeleteProject: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}))

import { useProjects } from '../../hooks/useProjects'

function renderProjectList() {
  const queryClient = new QueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <ProjectList />
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('ProjectList', () => {
  it('should render empty state when no projects exist', () => {
    vi.mocked(useProjects).mockReturnValue({
      data: [], isLoading: false, error: null,
    } as unknown as ReturnType<typeof useProjects>)
    renderProjectList()
    expect(screen.getByText(/no projects yet/i)).toBeInTheDocument()
  })

  it('should render loading spinner while fetching', () => {
    vi.mocked(useProjects).mockReturnValue({
      data: undefined, isLoading: true, error: null,
    } as unknown as ReturnType<typeof useProjects>)
    const { container } = renderProjectList()
    expect(container.querySelector('.animate-spin')).toBeInTheDocument()
  })

  it('should render project cards when projects exist', () => {
    vi.mocked(useProjects).mockReturnValue({
      data: [
        { id: '1', name: 'Alpha', description: 'First', owner_id: 'u1', created_at: '', updated_at: '' },
        { id: '2', name: 'Beta', description: null, owner_id: 'u1', created_at: '', updated_at: '' },
      ],
      isLoading: false,
      error: null,
    } as unknown as ReturnType<typeof useProjects>)
    renderProjectList()
    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Beta')).toBeInTheDocument()
  })

  it('should render error message on fetch failure', () => {
    vi.mocked(useProjects).mockReturnValue({
      data: undefined, isLoading: false, error: new Error('fetch failed'),
    } as unknown as ReturnType<typeof useProjects>)
    renderProjectList()
    expect(screen.getByText(/failed to load projects/i)).toBeInTheDocument()
  })
})
