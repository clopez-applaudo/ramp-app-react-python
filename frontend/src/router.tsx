// [LEVEL 0 - REFERENCE] Router configuration
//
// Learning objective: React Router v6 — key differences from Vue Router:
//
//   Vue Router                    React Router v6
//   ──────────────────────────    ──────────────────────────
//   <router-view>                 <Outlet>
//   router.beforeEach()           Loader functions / element prop
//   <RouterLink>                  <Link> / <NavLink>
//   useRoute().params             useParams()
//   useRoute().query              useSearchParams()
//   router.push('/path')          navigate('/path') from useNavigate()
//   router/index.ts routes array  createBrowserRouter([...]) or JSX <Routes>
//
// This file uses the JSX <Routes> style for readability.
// For data-loading patterns (loaders), see the React Router docs on createBrowserRouter.

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthGuard } from './components/AuthGuard'
import { Layout } from './components/Layout'
import { LoginForm } from './features/auth/LoginForm'
import { RegisterForm } from './features/auth/RegisterForm'
import { ProjectList } from './features/projects/ProjectList'
import { ProjectForm } from './features/projects/ProjectForm'
import { TaskList } from './features/tasks/TaskList'
import { NotFound } from './components/NotFound'

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Protected routes — AuthGuard redirects to /login if not authenticated */}
        <Route element={<AuthGuard />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/projects" replace />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/projects/new" element={<ProjectForm />} />
            <Route path="/projects/:projectId" element={<TaskList />} />
            <Route path="/projects/:projectId/edit" element={<ProjectForm />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
