import { useState, useRef, useEffect } from 'react'
import TagChip from './TagChip'

const COLORS = ['pink', 'blue', 'lime', 'mustard']

export default function NoteEditor({ note, onUpdate }) {
  const [tagInput, setTagInput] = useState('')
  const textareaRef = useRef(null)

  // Focus textarea when a new note is selected
  useEffect(() => {
    textareaRef.current?.focus()
  }, [note.id])

  function handleContentChange(e) {
    onUpdate(note.id, { content: e.target.value })
  }

  function handleTagKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTagsFromInput(tagInput)
    }
  }

  function handleTagBlur() {
    if (tagInput.trim()) addTagsFromInput(tagInput)
  }

  function addTagsFromInput(raw) {
    const newTags = raw
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t && !note.tags.includes(t))

    if (newTags.length > 0) {
      onUpdate(note.id, { tags: [...note.tags, ...newTags] })
    }
    setTagInput('')
  }

  function removeTag(tag) {
    onUpdate(note.id, { tags: note.tags.filter(t => t !== tag) })
  }

  return (
    <div className="note-editor">
      <textarea
        ref={textareaRef}
        className="note-editor__textarea"
        value={note.content}
        onChange={handleContentChange}
        placeholder="Write in Markdown…"
        spellCheck
      />
      <div className="note-editor__tag-bar">
        <span className="note-editor__tag-label">Tags</span>
        {note.tags.map((tag, i) => (
          <TagChip
            key={tag}
            label={tag}
            color={COLORS[i % COLORS.length]}
            onRemove={() => removeTag(tag)}
          />
        ))}
        <input
          className="note-editor__tag-input"
          type="text"
          placeholder="add tag…"
          value={tagInput}
          onChange={e => setTagInput(e.target.value)}
          onKeyDown={handleTagKeyDown}
          onBlur={handleTagBlur}
        />
      </div>
    </div>
  )
}
