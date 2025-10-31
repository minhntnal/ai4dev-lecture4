import React from 'react';
import { Note } from '../types/note';

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (noteId: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (noteId: string) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, selectedNoteId, onSelectNote, onCreateNote, onDeleteNote }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Notes</h2>
      {notes.length === 0 ? (
        <p>No notes yet. <button onClick={onCreateNote} className="text-blue-500">Create one!</button></p>
      ) : (
        <ul className="space-y-2">
          {notes.map((note) => (
            <li
              key={note.id}
              onClick={() => onSelectNote(note.id)}
              className={`cursor-pointer p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${
                note.id === selectedNoteId ? 'bg-gray-200 dark:bg-gray-600' : ''
              }`}
            >
              <div className="flex justify-between">
                <div className="font-medium">{note.title || `Untitled Note - ${new Date(note.createdAt).toLocaleDateString()}`}</div>
                <button onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNote(note.id);
                  }} className="text-red-500">Delete</button>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Last updated: {new Date(note.updatedAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NoteList;