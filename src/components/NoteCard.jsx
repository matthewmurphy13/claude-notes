import TagChip from './TagChip'

// Cycle colors across cards deterministically based on note index
const COLORS = ['pink', 'blue', 'lime', 'mustard']

function getColor(index) {
  return COLORS[index % COLORS.length]
}

// Strip basic markdown symbols for the sidebar preview line
function stripMarkdown(text) {
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\[(.+?)\]\(.+?\)/g, '$1')
    .replace(/^>\s+/gm, '')
    .replace(/\n+/g, ' ')
    .trim()
}

export default function NoteCard({ note, index, isActive, onClick }) {
  const color = getColor(index)
  const preview = stripMarkdown(note.content).slice(0, 90)

  return (
    <div
      className={`note-card ${isActive ? 'note-card--active' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      aria-selected={isActive}
    >
      <div className={`note-card__accent note-card__accent--${color}`} />
      <div className="note-card__body">
        <div className="note-card__title">{note.title || 'Untitled'}</div>
        {preview && (
          <div className="note-card__preview">{preview}</div>
        )}
        {note.tags.length > 0 && (
          <div className="note-card__tags">
            {note.tags.map((tag, i) => (
              <TagChip
                key={tag}
                label={tag}
                color={COLORS[i % COLORS.length]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
