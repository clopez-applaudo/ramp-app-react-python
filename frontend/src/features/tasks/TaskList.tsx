// [LEVEL 2 - EXERCISE] Task list component — implement this
//
// TODO (REQ-03-F-04, REQ-03-F-05, REQ-03-F-06): Implement TaskList.
//
// Requirements:
//   1. Receive projectId via useParams()
//   2. Use useTasks(projectId) to fetch tasks
//   3. Group tasks by status into three columns: "To Do", "In Progress", "Done"
//   4. Each task card shows: title, due date (relative), status dropdown
//   5. Status dropdown change calls useUpdateTask mutation (optimistic update)
//   6. Wrap TaskColumn in React.memo to prevent unnecessary re-renders
//   7. "Add Task" button opens a TaskForm (inline or modal)
//
// Learning objectives:
//   - useParams() for route params (replaces Vue's useRoute().params)
//   - Grouping with Array.reduce or filter
//   - React.memo: wraps a component so it only re-renders when its props change
//     Syntax: const TaskColumn = React.memo(function TaskColumn({ tasks, status }) { ... })
//   - Passing callback props (no $emit) — onStatusChange passed from parent to TaskCard
//
// Tests: TaskList.test.tsx (must pass when implementation is complete)

import { useParams } from 'react-router-dom'
import type { TaskStatus } from '../../types'

// Status display labels — maps internal enum values to human-readable strings
export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
}

export function TaskList() {
  const { projectId } = useParams<{ projectId: string }>()

  // TODO: Call useTasks(projectId!) to get tasks
  // TODO: Show loading spinner while isLoading
  // TODO: Show error message if error
  // TODO: Group tasks by status and render three columns

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Tasks</h1>
      {/* TODO: Implement — project ID is: {projectId} */}
      <p className="text-gray-400 italic">
        Task list not implemented yet. projectId = {projectId}
      </p>
    </div>
  )
}
