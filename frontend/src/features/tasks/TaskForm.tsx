// [LEVEL 2 - EXERCISE] Task form component — implement this
//
// TODO (REQ-03-F-02, REQ-03-F-03): Implement TaskForm.
//
// Requirements:
//   - Fields: title (required), description (optional), status (select), due_date (date input)
//   - Zod schema validates: title required, status enum, due_date format
//   - On submit: call onSuccess(newTask) callback prop with the created task
//     (do NOT directly update parent state — lift the result via callback prop)
//   - Show field-level Zod validation errors
//   - Show loading state on submit button while mutation is pending
//   - On success: reset form
//
// Key learning — controlled form vs uncontrolled:
//   React has NO v-model. Every input must have:
//     value={field.value}   ← controlled: React state drives the input
//     onChange={field.onChange}  ← updates state on user input
//   React Hook Form's register() provides both automatically.
//
// Key learning — lifting state up (replaces $emit):
//   This form does NOT store the created task itself.
//   It calls onSuccess(task) and the PARENT decides what to do with it.
//   This is the React equivalent of: this.$emit('task-created', task)
//
// Reference: See features/auth/LoginForm.tsx for the complete RHF + Zod pattern.
// Tests: TaskForm.test.tsx (must pass when implementation is complete)

import type { Task } from '../../types'

type TaskFormProps = {
  projectId: string
  onSuccess: (task: Task) => void
  onCancel: () => void
}

export function TaskForm({ projectId: _projectId, onSuccess: _onSuccess, onCancel }: TaskFormProps) {
  // TODO: Implement with React Hook Form + Zod
  // Fields: title, description, status (select), due_date
  // On valid submit: call useCreateTask(projectId).mutate(data, { onSuccess })

  return (
    <div className="bg-white p-4 rounded border border-gray-200">
      <h3 className="font-semibold mb-4">New Task</h3>
      {/* TODO: implement form */}
      <p className="text-gray-400 italic text-sm mb-4">Form not implemented yet.</p>
      <button onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">
        Cancel
      </button>
    </div>
  )
}
