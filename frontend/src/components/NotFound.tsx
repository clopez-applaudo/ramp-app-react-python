// [LEVEL 0 - REFERENCE] 404 Not Found page
import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <h1 className="text-4xl font-bold text-gray-400">404</h1>
      <p className="text-gray-500">Page not found</p>
      <Link to="/projects" className="text-indigo-600 hover:underline">
        Go to Projects
      </Link>
    </div>
  )
}
