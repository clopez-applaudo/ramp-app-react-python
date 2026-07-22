// [LEVEL 0 - REFERENCE] Register form tests
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { RegisterForm } from './RegisterForm'

vi.mock('../../api/auth', () => ({ registerUser: vi.fn() }))
import { registerUser } from '../../api/auth'

function renderRegisterForm() {
  return render(<MemoryRouter><RegisterForm /></MemoryRouter>)
}

describe('RegisterForm', () => {
  beforeEach(() => { vi.clearAllMocks() })

  it('should render all fields', () => {
    renderRegisterForm()
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
  })

  it('should validate password minimum length of 8 characters', async () => {
    renderRegisterForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/^password/i), 'short')
    await user.click(screen.getByRole('button', { name: /create account/i }))
    expect(await screen.findByText(/at least 8 characters/i)).toBeInTheDocument()
  })

  it('should show error when passwords do not match', async () => {
    renderRegisterForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/^password/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'different123')
    await user.click(screen.getByRole('button', { name: /create account/i }))
    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument()
  })

  it('should call registerUser with correct data on valid submit', async () => {
    vi.mocked(registerUser).mockResolvedValueOnce({
      id: '1', email: 'new@example.com', name: 'New', created_at: '2026-01-01'
    })
    renderRegisterForm()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/name/i), 'New User')
    await user.type(screen.getByLabelText(/email/i), 'new@example.com')
    await user.type(screen.getByLabelText(/^password/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password123')
    await user.click(screen.getByRole('button', { name: /create account/i }))
    await waitFor(() => {
      expect(registerUser).toHaveBeenCalledWith({
        email: 'new@example.com',
        password: 'password123',
        name: 'New User',
      })
    })
  })
})
