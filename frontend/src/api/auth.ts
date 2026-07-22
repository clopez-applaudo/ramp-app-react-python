// [LEVEL 0 - REFERENCE] Auth API calls
import { apiClient } from './client'
import type { AuthToken, User } from '../types'

export async function registerUser(data: {
  email: string
  password: string
  name: string
}): Promise<User> {
  const response = await apiClient.post<User>('/auth/register', data)
  return response.data
}

export async function loginUser(email: string, password: string): Promise<AuthToken> {
  // OAuth2 password flow requires form data (not JSON)
  const formData = new URLSearchParams()
  formData.append('username', email) // OAuth2 spec uses 'username' even for email
  formData.append('password', password)
  const response = await apiClient.post<AuthToken>('/auth/token', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  return response.data
}

export async function getCurrentUser(): Promise<User> {
  const response = await apiClient.get<User>('/auth/me')
  return response.data
}
