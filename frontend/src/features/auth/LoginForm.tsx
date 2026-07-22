// [LEVEL 0 - REFERENCE] Login form — fully implemented
//
// Learning objective: React Hook Form + Zod, controlled inputs, API error handling.
//
// Vue3 equivalent: a component using VeeValidate with a Zod schema.
//
// Key React concepts:
//   - useForm() returns register, handleSubmit, formState — no v-model needed
//   - register('email') wires the input: { name, ref, onChange, onBlur }
//   - handleSubmit wraps your onSubmit: validates first, calls onSubmit only if valid
//   - errors object contains field-level validation messages
//   - isSubmitting is true while the async submit function is running

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'

const loginSchema = z.object({
  email: z.string().email('Must be a valid email'),
  password: z.string().min(1, 'Password is required'),
})

type LoginInputs = z.infer<typeof loginSchema>

export function LoginForm() {
  const { login, error: authError, isLoading, user } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInputs>({ resolver: zodResolver(loginSchema) })

  // Navigate to projects when login succeeds (user is set)
  useEffect(() => {
    if (user) {
      navigate('/projects')
    }
  }, [user, navigate])

  async function onSubmit(data: LoginInputs) {
    await login(data.email, data.password)
    // Navigation will happen automatically via useEffect when user is set
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Sign in to DevTrack</h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:ring-indigo-500 px-3 py-2 border"
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register('password')}
              className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:ring-indigo-500 px-3 py-2 border"
            />
            {errors.password && (
              <p role="alert" className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* API-level error (wrong credentials) */}
          {authError && (
            <p role="alert" className="text-sm text-red-600">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-full flex justify-center py-2 px-4 rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {isSubmitting || isLoading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          No account?{' '}
          <Link to="/register" className="text-indigo-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
