import NoteCard from './NoteCard'
import TagChip from './TagChip'

export default function Sidebar({
  notes,
  activeNote,
  allTags,
  searchQuery,
  selectedTag,
  onSelectNote,
  onCreateNote,
  onSearchChange,
  onTagSelect,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <div className="sidebar__title">notes.</div>
        <div className="sidebar__subtitle">your thinking space</div>
        <button className="sidebar__new-btn" onClick={onCreateNote}>
          New Note +
        </button>
      </div>

      <div className="sidebar__search">
        <input
          className="sidebar__search-input"
          type="text"
          placeholder="search…"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
      </div>

      {allTags.length > 0 && (
        <div className="sidebar__tag-bar">
          {allTags.map(tag => (
            <TagChip
              key={tag}
              label={tag}
              color="pink"
              active={tag === selectedTag}
              onClick={() => onTagSelect(tag)}
            />
          ))}
        </div>
      )}

      <div className="sidebar__list">
        {notes.length === 0 ? (
          <div className="sidebar__empty">
            {searchQuery || selectedTag
              ? 'No notes match your filter.'
              : 'Create your first note →'}
          </div>
        ) : (
          notes.map((note, index) => (
            <NoteCard
              key={note.id}
              note={note}
              index={index}
              isActive={activeNote?.id === note.id}
              onClick={() => onSelectNote(note.id)}
            />
          ))
        )}
      </div>
    </aside>
  )
}
