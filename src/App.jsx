import React, { useState } from "react";
import { marked } from "marked";
import "./App.css";

const initialNotes = [
  { id: 1, content: "# My First Note\n\nStart writing here..." },
];

function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [activeId, setActiveId] = useState(1);
  const [isPreview, setIsPreview] = useState(false);

  const activeNote = notes.find((n) => n.id === activeId);

  // get first line as title for sidebar
  function getTitle(content) {
    const firstLine = content.split("\n")[0].replace(/^#+\s*/, "").trim();
    return firstLine || "Untitled";
  }

  function handleNewNote() {
    const newNote = {
      id: Date.now(),
      content: "# Enter title here\n\n",
    };
    setNotes([...notes, newNote]);
    setActiveId(newNote.id);
    setIsPreview(false);
  }

  function handleDelete(id) {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    if (activeId === id) {
      setActiveId(updated.length > 0 ? updated[0].id : null);
    }
  }

  function handleContentChange(value) {
    const updated = notes.map((n) => {
      if (n.id === activeId) {
        return { ...n, content: value };
      }
      return n;
    });
    setNotes(updated);
  }

  // insert markdown syntax at cursor
  function insertMarkdown(syntax, wrap) {
    const textarea = document.getElementById("editor-textarea");
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = activeNote.content.substring(start, end);
    let newText;

    if (wrap) {
      newText =
        activeNote.content.substring(0, start) +
        syntax + selected + syntax +
        activeNote.content.substring(end);
    } else {
      newText =
        activeNote.content.substring(0, start) +
        syntax + selected +
        activeNote.content.substring(end);
    }
    handleContentChange(newText);
  }

  function handleDownload() {
    if (!activeNote) return;
    const blob = new Blob([activeNote.content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "README.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-header">
          <span className="sidebar-title">NOTES</span>
          <button className="btn-new" onClick={handleNewNote}>+</button>
        </div>
        <div className="notes-list">
          {notes.map((note) => (
            <div
              key={note.id}
              className={note.id === activeId ? "note-item active" : "note-item"}
              onClick={() => { setActiveId(note.id); setIsPreview(false); }}
            >
              <span className="note-title"># {getTitle(note.content)}</span>
              <button
                className="btn-delete-note"
                onClick={(e) => { e.stopPropagation(); handleDelete(note.id); }}
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN EDITOR AREA */}
      <div className="main">
        {activeNote ? (
          <>
            {/* TOOLBAR */}
            <div className="toolbar">
              <div className="tabs">
                <button
                  className={!isPreview ? "tab active-tab" : "tab"}
                  onClick={() => setIsPreview(false)}
                >
                  Write
                </button>
                <button
                  className={isPreview ? "tab active-tab" : "tab"}
                  onClick={() => setIsPreview(true)}
                >
                  Preview
                </button>
              </div>

              <div className="format-buttons">
                <button className="fmt-btn" title="Heading" onClick={() => insertMarkdown("## ", false)}>H</button>
                <button className="fmt-btn bold" title="Bold" onClick={() => insertMarkdown("**", true)}>B</button>
                <button className="fmt-btn italic" title="Italic" onClick={() => insertMarkdown("*", true)}>I</button>
                <button className="fmt-btn strike" title="Strikethrough" onClick={() => insertMarkdown("~~", true)}>S</button>
                <button className="fmt-btn" title="Code" onClick={() => insertMarkdown("`", true)}>&lt;/&gt;</button>
                <button className="fmt-btn" title="Bullet List" onClick={() => insertMarkdown("\n- ", false)}>•≡</button>
                <button className="fmt-btn" title="Ordered List" onClick={() => insertMarkdown("\n1. ", false)}>1≡</button>
                <button className="fmt-btn" title="Blockquote" onClick={() => insertMarkdown("\n> ", false)}>"</button>
              </div>

              <button className="btn-download" onClick={handleDownload}>
                Download README.md
              </button>
            </div>

            {/* EDITOR or PREVIEW */}
            {!isPreview ? (
              <textarea
                id="editor-textarea"
                className="editor"
                value={activeNote.content}
                onChange={(e) => handleContentChange(e.target.value)}
                placeholder="Start writing..."
              />
            ) : (
              <div
                className="preview"
                dangerouslySetInnerHTML={{ __html: marked(activeNote.content) }}
              />
            )}
          </>
        ) : (
          <div className="no-note">
            <p>No note selected. Click + to create one.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
