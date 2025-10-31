import React, { useState, useEffect } from 'react';
import { Note } from '../types/note';

interface NoteEditorProps {
  selectedNote: Note | null;
  onUpdateNote: (id: string, title: string, content: string) => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ selectedNote, onUpdateNote }) => {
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

  if (!selectedNote) {
    return (
      <div className="flex-1 p-4">
        <p>Select a note or create a new one to start editing.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4">
      <input
        type="text"
        className="w-full text-2xl font-bold mb-4 p-2 border rounded dark:bg-gray-800 dark:text-white"
        placeholder="Note title"
        value={title}
        onChange={handleTitleChange}
      />
      <textarea
        className="w-full h-64 md:h-96 p-2 border rounded dark:bg-gray-800 dark:text-white"
        placeholder="Note content"
        value={content}
        onChange={handleContentChange}
      />
    </div>
  );
};

export default NoteEditor;