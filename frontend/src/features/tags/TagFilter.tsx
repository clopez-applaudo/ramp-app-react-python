// [LEVEL 3 - SPEC] Tag filter component — not yet implemented
//
// TODO (REQ-04-F-03, REQ-04-F-04): Implement TagFilter component.
//
// Requirements:
//   - Receives: tags (Tag[]), selectedTagIds (string[]), onToggle (tagId: string) => void
//   - Renders a list of tag badges (colored dots with name)
//   - Clicking a badge calls onToggle(tag.id)
//   - Selected tags have a visual indicator (ring/border)
//
// Key learning — useCallback:
//   This component should be wrapped in React.memo.
//   The onToggle prop passed from the parent MUST be wrapped in useCallback
//   in the parent component, otherwise TagFilter re-renders on every parent render
//   even though nothing tag-related changed.
//   See: Exercise 2 in PRD.md → Priority Exercises section
//
// TODO: implement this component

export function TagFilter() {
  return (
    <div>
      {/* TODO: Implement tag filter badges */}
      <p className="text-gray-400 text-sm italic">Tag filter not implemented yet.</p>
    </div>
  )
}
