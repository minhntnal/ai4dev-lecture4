import React from 'react';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  lastModified: number;
}

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
}

function NoteList({ notes, selectedNoteId, onSelectNote, onCreateNote, onDeleteNote }: NoteListProps) {
  return (
    <div className="w-1/3 p-4 border-r">
      <button
        onClick={onCreateNote}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 w-full"
      >
        New Note
      </button>
      <ul>
        {notes.map((note) => (
          <li
            key={note.id}
            className={`p-2 mb-2 rounded cursor-pointer ${
              note.id === selectedNoteId ? 'bg-gray-300' : 'hover:bg-gray-100'
            }`}
            onClick={() => onSelectNote(note.id)}
          >
            <div className="flex justify-between items-center">
              <span>{note.title.length > 30 ? note.title.substring(0, 30) + '...' : note.title}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent selecting the note when deleting
                  onDeleteNote(note.id);
                }}
                className="text-red-500 hover:text-red-700 font-bold"
              >
                X
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NoteList;