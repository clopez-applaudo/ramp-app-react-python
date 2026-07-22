// [LEVEL 3 - SPEC] Dashboard component — not yet implemented
//
// TODO (REQ-05): Implement the Dashboard component.
//
// This is the most important exercise for understanding useEffect.
// READ THE COMMENTS CAREFULLY before implementing.
//
// Requirements:
//   1. Fetch stats from GET /api/v1/dashboard/stats on mount
//   2. Display: total_projects, total_tasks, tasks_by_status breakdown, overdue_tasks
//   3. Implement date range filter using useReducer (REQ-05-F-03)
//   4. Cancel in-flight requests on unmount using AbortController (REQ-05-F-02)
//   5. Wrap stat cards in React.memo (REQ-05-F-04)
//
// === THE useEffect EXERCISE ===
//
// WRONG (common Vue3 developer mistake — causes infinite loop):
//   useEffect(async () => {
//     const data = await fetchStats()
//     setStats(data)
//   })  ← missing dependency array — runs every render
//
// WRONG (stale closure / memory leak):
//   useEffect(() => {
//     fetchStats().then(setStats)
//     // no cleanup — if component unmounts before fetch completes,
//     // setStats is called on an unmounted component → memory leak
//   }, [])
//
// CORRECT pattern with AbortController:
//   useEffect(() => {
//     const controller = new AbortController()
//     fetchStats(controller.signal)
//       .then(setStats)
//       .catch(err => {
//         if (err.name !== 'AbortError') setError(err.message)
//       })
//     return () => controller.abort()  // cleanup: abort on unmount
//   }, [])  // [] means "run once after mount" — equivalent to Vue's onMounted
//
// === THE useReducer EXERCISE ===
//
// State shape for date filter:
//   type FilterState = {
//     startDate: string | null
//     endDate: string | null
//     isLoading: boolean
//     error: string | null
//   }
//
//   type FilterAction =
//     | { type: 'SET_DATE_RANGE'; payload: { start: string; end: string } }
//     | { type: 'FETCH_START' }
//     | { type: 'FETCH_SUCCESS' }
//     | { type: 'FETCH_ERROR'; payload: string }
//
// Use useReducer instead of multiple useState calls when state transitions
// are interdependent (e.g., loading and error shouldn't both be true at once).

export function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      {/* TODO: Implement stats display, date filter, and useEffect with cleanup */}
      <p className="text-gray-400 italic">Dashboard not implemented yet. See PRD.md REQ-05.</p>
    </div>
  )
}
