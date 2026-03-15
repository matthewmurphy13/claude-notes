import { useState } from 'react'
import { useNotes } from './hooks/useNotes'
import Sidebar from './components/Sidebar'
import NoteEditor from './components/NoteEditor'
import NotePreview from './components/NotePreview'
import './index.css'
import './App.css'

export default function App() {
  const {
    notes,
    activeNote,
    allTags,
    searchQuery,
    selectedTag,
    createNote,
    updateNote,
    deleteNote,
    setActiveNote,
    setSearchQuery,
    setSelectedTag,
  } = useNotes()

  const [editMode, setEditMode] = useState(true)

  function handleCreateNote() {
    createNote()
    setEditMode(true)
  }

  function handleTitleChange(e) {
    if (activeNote) updateNote(activeNote.id, { title: e.target.value })
  }

  function handleDelete() {
    if (activeNote) deleteNote(activeNote.id)
  }

  return (
    <div className="app">
      <Sidebar
        notes={notes}
        activeNote={activeNote}
        allTags={allTags}
        searchQuery={searchQuery}
        selectedTag={selectedTag}
        onSelectNote={setActiveNote}
        onCreateNote={handleCreateNote}
        onSearchChange={setSearchQuery}
        onTagSelect={setSelectedTag}
      />

      <main className="main-panel">
        {activeNote ? (
          <>
            <div className="toolbar">
              <input
                className="toolbar__title"
                type="text"
                value={activeNote.title}
                onChange={handleTitleChange}
                placeholder="Untitled"
              />
              <div className="toolbar__toggle">
                <button
                  className={`toolbar__toggle-btn ${editMode ? 'toolbar__toggle-btn--active' : ''}`}
                  onClick={() => setEditMode(true)}
                >
                  Edit
                </button>
                <button
                  className={`toolbar__toggle-btn ${!editMode ? 'toolbar__toggle-btn--active' : ''}`}
                  onClick={() => setEditMode(false)}
                >
                  Preview
                </button>
              </div>
              <button
                className="toolbar__delete"
                onClick={handleDelete}
                title="Delete note"
                aria-label="Delete note"
              >
                ✕
              </button>
            </div>

            {editMode ? (
              <NoteEditor note={activeNote} onUpdate={updateNote} />
            ) : (
              <NotePreview content={activeNote.content} />
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state__title">notes.</div>
            <p className="empty-state__hint">Create a note to get started</p>
            <button className="empty-state__btn" onClick={handleCreateNote}>
              New Note +
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
