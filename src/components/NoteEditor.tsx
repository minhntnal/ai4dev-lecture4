import React, { useState, useEffect } from 'react';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  lastModified: number;
}

interface NoteEditorProps {
  selectedNote: Note | null;
  onUpdateNote: (id: string, title: string, content: string) => void;
}

function NoteEditor({ selectedNote, onUpdateNote }: NoteEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setContent(selectedNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [selectedNote]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (selectedNote) {
      onUpdateNote(selectedNote.id, e.target.value, content);
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (selectedNote) {
      onUpdateNote(selectedNote.id, title, e.target.value);
    }
  };

  return (
    <div className="w-2/3 p-4">
      {selectedNote ? (
        <div>
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            className="text-2xl font-bold mb-2 p-2 w-full border rounded"
            placeholder="Note Title"
          />
          <textarea
            value={content}
            onChange={handleContentChange}
            className="w-full h-96 p-2 border rounded"
            placeholder="Start writing your note..."
          />
        </div>
      ) : (
        <div className="flex justify-center items-center h-full">
          <p className="text-gray-500">Select a note to view or create a new one.</p>
        </div>
      )}
    </div>
  );
}

export default NoteEditor;