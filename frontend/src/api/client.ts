// [LEVEL 0 - REFERENCE] Axios instance with JWT interceptor
//
// Learning objective: Axios interceptors for attaching auth tokens.
// Compare with a PHP Guzzle middleware or Laravel HTTP client macro.
//
// The request interceptor reads the token from AuthContext and attaches it
// to every outgoing request. This means individual API calls don't need
// to manually add the Authorization header.
//
// The response interceptor handles 401 errors globally — if the token expires,
// the user is redirected to login automatically.

import axios from 'axios'

export const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Store the token setter so the interceptor can access the latest token
// without creating a circular dependency with AuthContext.
let _getToken: (() => string | null) | null = null

export function registerTokenGetter(fn: () => string | null) {
  _getToken = fn
}

// Attach JWT to every request
apiClient.interceptors.request.use((config) => {
  const token = _getToken?.()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Redirect to login on 401 (expired/invalid token)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token by navigating to login — AuthContext handles state cleanup
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
