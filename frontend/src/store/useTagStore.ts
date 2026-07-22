// [LEVEL 3 - SPEC] Tag filter — Zustand store
//
// TODO (REQ-04-F-01): Implement the tag filter Zustand store.
//
// Learning objective: Zustand is the React/Python stack's closest equivalent to Pinia.
// Key differences from Pinia:
//   - No `defineStore` — just `create()` with a function
//   - State + actions defined together in the same object
//   - No `this` — use `set()` to update state, `get()` to read it
//   - Access from components: const { selectedTagIds, toggleTag } = useTagStore()
//
// Requirements:
//   state:
//     selectedTagIds: string[]  — IDs of currently selected tag filters
//
//   actions:
//     toggleTag(tagId: string): void
//       — if tagId is in selectedTagIds, remove it; otherwise add it
//     clearTags(): void
//       — reset selectedTagIds to []
//
// Example Zustand store structure:
//   import { create } from 'zustand'
//
//   type TagStore = {
//     selectedTagIds: string[]
//     toggleTag: (tagId: string) => void
//     clearTags: () => void
//   }
//
//   export const useTagStore = create<TagStore>((set, get) => ({
//     selectedTagIds: [],
//     toggleTag: (tagId) => {
//       const current = get().selectedTagIds
//       set({
//         selectedTagIds: current.includes(tagId)
//           ? current.filter(id => id !== tagId)
//           : [...current, tagId]
//       })
//     },
//     clearTags: () => set({ selectedTagIds: [] }),
//   }))

// TODO: Implement and export useTagStore
export function useTagStore() {
  throw new Error('useTagStore not implemented yet')
}
