import { Note } from '../types/note';

const NOTES_STORAGE_KEY = 'notes';

export const localStorageService = {
  getNotes(): Note[] {
    try {
      const notesJson = localStorage.getItem(NOTES_STORAGE_KEY);
      return notesJson ? JSON.parse(notesJson).map((note: Note) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      })) : [];
    } catch (error) {
      console.error('Error getting notes from localStorage:', error);
      return [];
    }
  },

  saveNotes(notes: Note[]): void {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Error saving notes to localStorage:', error);
    }
  },

  getNoteById(id: string): Note | undefined {
    const notes = this.getNotes();
    return notes.find(note => note.id === id);
  },

  addNote(note: Note): void {
    const notes = this.getNotes();
    notes.push(note);
    this.saveNotes(notes);
  },

  updateNote(updatedNote: Note): void {
    let notes = this.getNotes();
    notes = notes.map(note => note.id === updatedNote.id ? updatedNote : note);
    this.saveNotes(notes);
  },

  deleteNote(id: string): void {
    let notes = this.getNotes();
    notes = notes.filter(note => note.id !== id);
    this.saveNotes(notes);
  },
};