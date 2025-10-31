import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import NoteList from './components/NoteList';
import NoteEditor from './components/NoteEditor';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  lastModified: number;
}

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  useEffect(() => {
    // Load notes from local storage
    const storedNotes = localStorage.getItem('notes');
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  useEffect(() => {
    // Save notes to local storage whenever notes change
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const createNote = () => {
    const newNote: Note = {
      id: uuidv4(),
      title: 'New Note',
      content: '',
      createdAt: Date.now(),
      lastModified: Date.now(),
    };
    setNotes([...notes, newNote]);
    setSelectedNoteId(newNote.id);
  };

  const updateNote = (id: string, updatedTitle: string, updatedContent: string) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, title: updatedTitle, content: updatedContent, lastModified: Date.now() } : note
    );
    setNotes(updatedNotes);
  };

  const deleteNote = (id: string) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
    setSelectedNoteId(null);
  };

  const selectedNote = notes.find((note) => note.id === selectedNoteId);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Notes</h1>
      <div className="flex">
        <NoteList
          notes={notes}
          selectedNoteId={selectedNoteId}
          onSelectNote={(id) => setSelectedNoteId(id)}
          onCreateNote={createNote}
          onDeleteNote={deleteNote}
        />
        <NoteEditor selectedNote={selectedNote} onUpdateNote={(id, title, content) => updateNote(id, title, content)} />
      </div>
    </div>
  );
}

export default App;