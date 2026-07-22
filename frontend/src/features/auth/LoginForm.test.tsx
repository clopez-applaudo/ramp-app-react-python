// [LEVEL 0 - REFERENCE] Login form tests
//
// Learning objective: React Testing Library (RTL) + Vitest.
//
// RTL philosophy: test what the USER sees, not implementation details.
//   - Query by role/label/text — not by class names or component internals
//   - Never test that useState was called; test that the UI changed
//
// Vue Test Utils equivalent comparison:
//   wrapper.find('input').setValue(...)    →  userEvent.type(input, ...)
//   wrapper.trigger('click')               →  userEvent.click(button)
//   expect(wrapper.text()).toContain(...)  →  expect(screen.getByText(...)).toBeInTheDocument()
//
// MSW (Mock Service Worker) is used to intercept HTTP requests in tests.
// It replaces the actual API calls without needing to mock axios directly.

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { LoginForm } from './LoginForm'
import { AuthProvider } from '../../context/AuthContext'

// Mock the auth API module — we don't want to make real HTTP calls in tests
vi.mock('../../api/auth', () => ({
  loginUser: vi.fn(),
  getCurrentUser: vi.fn(),
}))

import { loginUser, getCurrentUser } from '../../api/auth'

function renderLoginForm() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <AuthProvider>
          <LoginForm />
        </AuthProvider>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('LoginForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render email and password fields', () => {
    renderLoginForm()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('should show validation error when email is empty', async () => {
    renderLoginForm()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText(/must be a valid email/i)).toBeInTheDocument()
  })

  it('should show validation error when password is empty', async () => {
    renderLoginForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText(/password is required/i)).toBeInTheDocument()
  })

  it('should show API error message on invalid credentials', async () => {
    vi.mocked(loginUser).mockRejectedValueOnce(new Error('401'))
    renderLoginForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/email/i), 'wrong@example.com')
    await user.type(screen.getByLabelText(/password/i), 'wrongpass')
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText(/invalid email or password/i)).toBeInTheDocument()
  })

  it('should not call API when form is invalid', async () => {
    renderLoginForm()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(loginUser).not.toHaveBeenCalled()
  })

  it('should call loginUser with email and password on valid submit', async () => {
    vi.mocked(loginUser).mockResolvedValueOnce({ access_token: 'token', token_type: 'bearer' })
    vi.mocked(getCurrentUser).mockResolvedValueOnce({
      id: '1', email: 'test@example.com', name: 'Test', created_at: '2026-01-01'
    })
    renderLoginForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.type(screen.getByLabelText(/password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(loginUser).toHaveBeenCalledWith('test@example.com', 'password123')
    })
  })
})
