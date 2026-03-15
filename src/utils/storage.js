const KEY = 'claude-notes'

export function getNotes() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    console.warn('[notes] localStorage parse error — returning empty')
    return []
  }
}

export function saveNotes(notes) {
  if (!Array.isArray(notes)) return
  try {
    localStorage.setItem(KEY, JSON.stringify(notes))
  } catch (e) {
    console.error('[notes] localStorage save failed (quota exceeded?)', e)
  }
}

export function clearNotes() {
  localStorage.removeItem(KEY)
}
