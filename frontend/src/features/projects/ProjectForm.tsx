// [LEVEL 1 - GUIDED] Project create/edit form
//
// TODO (REQ-02-F-05): This form is a stub. Implement it using React Hook Form + Zod.
// Reference: See features/auth/LoginForm.tsx for the complete pattern.
//
// Requirements:
//   - Fields: name (required, max 100 chars), description (optional, max 500 chars)
//   - On create (/projects/new): call useCreateProject().mutate(data)
//   - On edit (/projects/:id/edit): pre-fill form with existing project data,
//     call useUpdateProject().mutate({ id, data })
//   - After success: navigate back to /projects
//   - Show field-level validation errors
//
// Hint: use useParams() to get the projectId for edit mode.
//       use useProject(projectId) to load existing project data for the form default values.
//       React Hook Form's defaultValues can be set after async load using reset().

import { useParams } from 'react-router-dom'

export function ProjectForm() {
  const { projectId } = useParams<{ projectId: string }>()
  const isEditing = !!projectId

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {isEditing ? 'Edit Project' : 'New Project'}
      </h1>
      {/* TODO: Implement form with React Hook Form + Zod */}
      <p className="text-gray-400 italic">Form not yet implemented — complete this as a Level 1 exercise.</p>
    </div>
  )
}
