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
      // Filter out empty notes before saving
      const validNotes = notes.filter(note => note.title || note.content);
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(validNotes));
    } catch (error) {
      console.error('Error saving notes to localStorage:', error);
      // Attempt to clear localStorage if saving fails (potential data corruption)
      try {
        localStorage.removeItem(NOTES_STORAGE_KEY);
        console.warn('Cleared localStorage due to potential data corruption.');
      } catch (clearError) {
        console.error('Failed to clear localStorage:', clearError);
      }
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