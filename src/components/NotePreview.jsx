import ReactMarkdown from 'react-markdown'

export default function NotePreview({ content }) {
  return (
    <div className="note-preview">
      {content.trim() ? (
        <ReactMarkdown>{content}</ReactMarkdown>
      ) : (
        <p className="note-preview__empty">Nothing to preview. Switch to Edit to write something.</p>
      )}
    </div>
  )
}
