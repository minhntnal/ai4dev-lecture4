import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import NoteList from '../components/NoteList';
import NoteEditor from '../components/NoteEditor';
import NewNoteButton from '../components/NewNoteButton';
import { Note } from '../types/note';
import { generateNoteTitle } from '../utils/noteUtils';
import useAutoSave from '../hooks/useAutoSave';
import { localStorageService } from '../services/localStorageService'; // Import localStorageService

const HomePage: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  useEffect(() => {
    setNotes(localStorageService.getNotes());
  }, []);

  useEffect(() => {
    localStorageService.saveNotes(notes);
  }, [notes]);

  const createNote = () => {
    const now = new Date();
    const newNote: Note = {
      id: uuidv4(),
      title: 'New Note',
      content: '',
      createdAt: now,
      updatedAt: now,
    };
    setNotes(prevNotes => [...prevNotes, newNote]);
    setSelectedNoteId(newNote.id);
  };

  const updateNote = (id: string, updatedTitle: string, updatedContent: string) => {
    setNotes(prevNotes =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, title: updatedTitle, content: updatedContent, updatedAt: new Date() } : note
      )
    );
  };

  const handleDeleteNoteConfirm = (id: string) => {
    setNotes(prevNotes => prevNotes.filter((note) => note.id !== id));
    if (selectedNoteId === id) {
      setSelectedNoteId(null);
    }
  };

  const selectedNote = notes.find((note) => note.id === selectedNoteId);

  useAutoSave({
    note: selectedNote || null,
    onSave: (id, title, content) => {
      updateNote(id, title, content);
    },
  });

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Notes</h1>
      <div className="flex">
        <NoteList
          notes={notes}
          selectedNoteId={selectedNoteId}
          onSelectNote={setSelectedNoteId}
          onCreateNote={createNote}
          onDeleteNote={handleDeleteNoteConfirm}
        />
        <NoteEditor selectedNote={selectedNote || null} onUpdateNote={updateNote} />
      </div>
      <NewNoteButton onClick={createNote} />
    </div>
  );
};

export default HomePage;