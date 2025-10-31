import { localStorageService } from '../../src/services/localStorageService';
import { Note } from '../../src/types/note';

// Mock localStorage
const mockLocalStorage = {
  store: {} as Record<string, string>,
  getItem(key: string) {
    return this.store[key] || null;
  },
  setItem(key: string, value: string) {
    this.store[key] = value;
  },
  removeItem(key: string) {
    delete this.store[key];
  },
  clear() {
    this.store = {};
  },
};

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});

describe('localStorageService', () => {
  const NOTES_STORAGE_KEY = 'notes';

  beforeEach(() => {
    mockLocalStorage.clear();
  });

  it('should get an empty array if no notes are stored', () => {
    expect(localStorageService.getNotes()).toEqual([]);
  });

  it('should get stored notes', () => {
    const notes: Note[] = [
      { id: '1', title: 'Test Note 1', content: 'Content 1', createdAt: new Date(), updatedAt: new Date() },
      { id: '2', title: 'Test Note 2', content: 'Content 2', createdAt: new Date(), updatedAt: new Date() },
    ];
    localStorageService.saveNotes(notes);
    expect(localStorageService.getNotes()).toEqual(notes);
  });

  it('should save notes to localStorage', () => {
    const notes: Note[] = [
      { id: '1', title: 'Test Note 1', content: 'Content 1', createdAt: new Date(), updatedAt: new Date() },
    ];
    localStorageService.saveNotes(notes);
    expect(mockLocalStorage.getItem(NOTES_STORAGE_KEY)).toBe(JSON.stringify(notes));
  });

  it('should add a note and save it', () => {
    const newNote: Note = { id: '1', title: 'New Note', content: 'New Content', createdAt: new Date(), updatedAt: new Date() };
    localStorageService.addNote(newNote);
    expect(localStorageService.getNotes()).toContainEqual(newNote);
  });

  it('should update a note and save it', () => {
    const initialNote: Note = { id: '1', title: 'Initial Title', content: 'Initial Content', createdAt: new Date(), updatedAt: new Date() };
    localStorageService.addNote(initialNote);
    const updatedNote: Note = { ...initialNote, title: 'Updated Title', content: 'Updated Content', updatedAt: new Date() };
    localStorageService.updateNote(updatedNote);
    expect(localStorageService.getNoteById('1')).toEqual(updatedNote);
  });

  it('should delete a note and save the changes', () => {
    const note1: Note = { id: '1', title: 'Note 1', content: 'Content 1', createdAt: new Date(), updatedAt: new Date() };
    const note2: Note = { id: '2', title: 'Note 2', content: 'Content 2', createdAt: new Date(), updatedAt: new Date() };
    localStorageService.addNote(note1);
    localStorageService.addNote(note2);
    localStorageService.deleteNote('1');
    expect(localStorageService.getNotes()).toEqual([note2]);
    expect(localStorageService.getNoteById('1')).toBeUndefined();
  });

  it('should handle corrupted JSON data gracefully when getting notes', () => {
    mockLocalStorage.setItem(NOTES_STORAGE_KEY, 'invalid json');
    expect(localStorageService.getNotes()).toEqual([]);
  });

  it('should filter out empty notes before saving', () => {
    const notesWithEmpty: Note[] = [
      { id: '1', title: 'Note 1', content: 'Content 1', createdAt: new Date(), updatedAt: new Date() },
      { id: '2', title: '', content: '', createdAt: new Date(), updatedAt: new Date() }, // Empty note
      { id: '3', title: 'Note 3', content: 'Content 3', createdAt: new Date(), updatedAt: new Date() },
    ];
    localStorageService.saveNotes(notesWithEmpty);
    const savedNotes = localStorageService.getNotes();
    expect(savedNotes.length).toBe(2);
    expect(savedNotes.some(note => note.id === '2')).toBe(false);
  });
});