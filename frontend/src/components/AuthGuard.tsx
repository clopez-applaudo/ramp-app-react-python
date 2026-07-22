// [LEVEL 0 - REFERENCE] AuthGuard — protects routes from unauthenticated access
//
// Learning objective: Route guarding in React Router v6.
//
// Vue Router equivalent: router.beforeEach() navigation guard
//
// React Router v6 has no global beforeEach. Instead, you wrap protected routes
// in a layout route that renders <Outlet> only when authenticated, and redirects
// otherwise. This component IS that layout route.
//
// The <Outlet> component renders the matched child route — equivalent to <router-view>.

import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function AuthGuard() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    )
  }

  // If not authenticated, redirect to login
  // The 'replace' prop replaces the current history entry so the back button
  // doesn't return to the guarded route
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Authenticated — render the matched child route
  return <Outlet />
}
