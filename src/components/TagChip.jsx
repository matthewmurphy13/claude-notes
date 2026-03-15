// TagChip — three modes:
//   display-only: no onClick, no onRemove
//   filter:       onClick provided (tag filter bar)
//   removable:    onRemove provided (note editor)
export default function TagChip({ label, color = 'pink', active = false, onClick, onRemove }) {
  return (
    <span
      className={`tag-chip tag-chip--${color} ${active ? 'tag-chip--active' : ''} ${onClick ? 'tag-chip--clickable' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {label}
      {onRemove && (
        <button
          className="tag-chip__remove"
          onClick={(e) => { e.stopPropagation(); onRemove() }}
          aria-label={`Remove tag ${label}`}
        >
          ×
        </button>
      )}
    </span>
  )
}
