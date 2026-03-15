import { useState, useEffect, useRef, useMemo } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getNotes, saveNotes } from '../utils/storage'

export function useNotes() {
  const [notes, setNotes] = useState(() => getNotes())
  const [activeNoteId, setActiveNoteId] = useState(() => {
    const loaded = getNotes()
    return loaded.length > 0 ? loaded[0].id : null
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)

  // Skip the initial mount write (avoids double-write in React 19 StrictMode)
  const hasMounted = useRef(false)
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }
    saveNotes(notes)
  }, [notes])

  // Derived: all unique tags across all notes, sorted
  const allTags = useMemo(() => {
    const tagSet = new Set()
    notes.forEach(n => n.tags.forEach(t => tagSet.add(t)))
    return [...tagSet].sort()
  }, [notes])

  // Derived: filtered + sorted notes
  const filteredNotes = useMemo(() => {
    let result = notes
    if (selectedTag) {
      result = result.filter(n => n.tags.includes(selectedTag))
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        n =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      )
    }
    return [...result].sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    )
  }, [notes, selectedTag, searchQuery])

  const activeNote = useMemo(
    () => notes.find(n => n.id === activeNoteId) ?? null,
    [notes, activeNoteId]
  )

  function createNote() {
    const now = new Date().toISOString()
    const note = {
      id: uuidv4(),
      title: 'Untitled',
      content: '',
      tags: [],
      createdAt: now,
      updatedAt: now,
    }
    setNotes(prev => [note, ...prev])
    setActiveNoteId(note.id)
    return note.id
  }

  function updateNote(id, updates) {
    setNotes(prev =>
      prev.map(n =>
        n.id === id
          ? { ...n, ...updates, updatedAt: new Date().toISOString() }
          : n
      )
    )
  }

  function deleteNote(id) {
    setNotes(prev => {
      const next = prev.filter(n => n.id !== id)
      if (activeNoteId === id) {
        setActiveNoteId(next.length > 0 ? next[0].id : null)
      }
      return next
    })
  }

  function handleSetActiveNote(id) {
    setActiveNoteId(id)
  }

  function handleSetSelectedTag(tag) {
    setSelectedTag(prev => (prev === tag ? null : tag))
  }

  return {
    notes: filteredNotes,
    allNotes: notes,
    activeNote,
    allTags,
    searchQuery,
    selectedTag,
    createNote,
    updateNote,
    deleteNote,
    setActiveNote: handleSetActiveNote,
    setSearchQuery,
    setSelectedTag: handleSetSelectedTag,
  }
}
