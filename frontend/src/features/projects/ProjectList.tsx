// [LEVEL 1 - GUIDED] Project list component
//
// Learning objective: useQuery, loading/error states, empty state, navigation.
//
// This component is partially implemented. The list rendering and empty state
// are implemented. The delete functionality is a TODO.

import { Link } from 'react-router-dom'
import { useProjects, useDeleteProject } from '../../hooks/useProjects'

export function ProjectList() {
  const { data: projects, isLoading, error } = useProjects()
  const deleteMutation = useDeleteProject()

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded text-red-700">
        Failed to load projects. Please refresh.
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <Link
          to="/projects/new"
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          New Project
        </Link>
      </div>

      {projects?.length === 0 ? (
        // REQ-02-F-03: Empty state
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No projects yet. Create one!</p>
          <Link to="/projects/new" className="mt-2 text-indigo-600 hover:underline block">
            Create your first project
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects?.map((project) => (
            // REQ-02-F-04: Project card
            <div
              key={project.id}
              className="bg-white rounded-lg shadow border border-gray-200 p-5"
            >
              <Link to={`/projects/${project.id}`}>
                <h2 className="text-lg font-semibold text-gray-900 hover:text-indigo-600">
                  {project.name}
                </h2>
              </Link>
              {project.description && (
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                  {project.description}
                </p>
              )}
              <div className="mt-4 flex justify-between items-center">
                <Link
                  to={`/projects/${project.id}/edit`}
                  className="text-sm text-indigo-600 hover:underline"
                >
                  Edit
                </Link>
                {/* TODO (REQ-02-F-07): Replace this button with a confirmation modal.
                    Currently it deletes immediately — add a window.confirm() first
                    (or better: a proper modal component).
                    Hint: deleteMutation.mutate(project.id) triggers the delete.
                */}
                <button
                  onClick={() => deleteMutation.mutate(project.id)}
                  disabled={deleteMutation.isPending}
                  className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
