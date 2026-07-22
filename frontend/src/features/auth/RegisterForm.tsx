// [LEVEL 0 - REFERENCE] Register form
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../../api/auth'

const registerSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Must be a valid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type RegisterInputs = z.infer<typeof registerSchema>

export function RegisterForm() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInputs>({ resolver: zodResolver(registerSchema) })

  async function onSubmit(data: RegisterInputs) {
    try {
      await registerUser({ email: data.email, password: data.password, name: data.name })
      navigate('/login')
    } catch {
      setError('root', { message: 'Registration failed. Email may already be in use.' })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create account</h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {(['name', 'email', 'password', 'confirmPassword'] as const).map((field) => (
            <div key={field}>
              <label htmlFor={field} className="block text-sm font-medium text-gray-700 capitalize">
                {field === 'confirmPassword' ? 'Confirm password' : field}
              </label>
              <input
                id={field}
                type={field.includes('assword') ? 'password' : 'text'}
                {...register(field)}
                className="mt-1 block w-full rounded border-gray-300 shadow-sm px-3 py-2 border"
              />
              {errors[field] && (
                <p role="alert" className="mt-1 text-sm text-red-600">
                  {errors[field]?.message}
                </p>
              )}
            </div>
          ))}

          {errors.root && (
            <p role="alert" className="text-sm text-red-600">{errors.root.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
