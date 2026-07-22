// [LEVEL 0 - REFERENCE] Auth context and useAuth hook
//
// Learning objective: React Context + useReducer for global auth state.
//
// Vue3 equivalent: a Pinia store with `user`, `token`, `login()`, `logout()` actions.
//
// Key differences from Vue3:
//   1. No magic reactivity — we use createContext + useReducer to manage state
//   2. Context provides values to the component tree; any component can read it via useContext
//   3. useReducer is like a local Redux — state + dispatch + reducer function
//      It replaces multiple useState calls when state transitions are interdependent
//   4. The custom hook (useAuth) is the public API — components never import the context directly
//
// Token storage decision:
//   - Stored in React state (memory), NOT localStorage
//   - Reason: localStorage is vulnerable to XSS attacks
//   - Trade-off: token is lost on page refresh (user must log in again)
//   - Production solution: use HTTP-only cookies (requires backend changes)

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from 'react'
import { loginUser, getCurrentUser } from '../api/auth'
import { registerTokenGetter } from '../api/client'
import type { User } from '../types'

// --- State shape ---
type AuthState = {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
}

// --- Actions (discriminated union) ---
// This is the TypeScript equivalent of a PHP match/switch on action type
type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_ERROR'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_USER'; payload: User }

// --- Reducer ---
// Pure function: (currentState, action) → newState
// No side effects allowed here — just state transitions
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null }
    case 'LOGIN_SUCCESS':
      return {
        user: action.payload.user,
        token: action.payload.token,
        isLoading: false,
        error: null,
      }
    case 'LOGIN_ERROR':
      return { ...state, isLoading: false, error: action.payload }
    case 'LOGOUT':
      return { user: null, token: null, isLoading: false, error: null }
    case 'SET_USER':
      return { ...state, user: action.payload, isLoading: false }
    default:
      return state
  }
}

// --- Context type ---
type AuthContextValue = {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

// createContext requires a default value — we use null and assert in useAuth
const AuthContext = createContext<AuthContextValue | null>(null)

// --- Provider ---
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    isLoading: false,
    error: null,
  })

  // Register the token getter with the axios client
  // useEffect with [] runs once after mount — equivalent to Vue's onMounted
  useEffect(() => {
    registerTokenGetter(() => state.token)
  }, [state.token])

  async function login(email: string, password: string) {
    dispatch({ type: 'LOGIN_START' })
    try {
      const tokenData = await loginUser(email, password)
      // Temporarily register the token so getCurrentUser() can use it
      // before we commit it to state
      registerTokenGetter(() => tokenData.access_token)
      const user = await getCurrentUser()
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: tokenData.access_token } })
    } catch {
      dispatch({ type: 'LOGIN_ERROR', payload: 'Invalid email or password' })
    }
  }

  function logout() {
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// --- Custom hook ---
// This is the public API. Components use: const { user, login, logout } = useAuth()
// The runtime check ensures it's only used inside AuthProvider (fail fast).
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
