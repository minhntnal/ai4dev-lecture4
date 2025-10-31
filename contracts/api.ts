// API Contracts for localStorage interaction

/**
 * Retrieves all notes from localStorage.
 * @returns {Promise<Array<Note>>} A promise that resolves to an array of Note objects.
 */
export async function getNotes(): Promise<Array<Note>> {
  const notesJson = localStorage.getItem('notes');
  if (!notesJson) {
    return [];
  }
  try {
    const notes = JSON.parse(notesJson);
    // Ensure notes have expected structure, e.g., add default values if missing
    return notes.map((note: Note) => ({
      id: note.id,
      title: note.title || generateTitle(note.content),
      content: note.content,
      createdAt: note.createdAt,
      lastModified: note.lastModified,
    }));
  } catch (error) {
    console.error("Failed to parse notes from localStorage:", error);
    return [];
  }
}

/**
 * Retrieves a single note by its ID from localStorage.
 * @param {string} id - The ID of the note to retrieve.
 * @returns {Promise<Note | null>} A promise that resolves to the Note object or null if not found.
 */
export async function getNote(id: string): Promise<Note | null> {
  const notes = await getNotes();
  const note = notes.find(n => n.id === id);
  return note || null;
}

/**
 * Creates a new note and saves it to localStorage.
 * @param {Omit<Note, 'id' | 'createdAt' | 'lastModified'>} noteData - The data for the new note.
 * @returns {Promise<Note>} A promise that resolves to the newly created Note object.
 */
export async function createNote(noteData: Omit<Note, 'id' | 'createdAt' | 'lastModified'>): Promise<Note> {
  const newNote: Note = {
    id: crypto.randomUUID(),
    title: noteData.title || generateTitle(noteData.content),
    content: noteData.content,
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString(),
  };

  const notes = await getNotes();
  notes.push(newNote);
  localStorage.setItem('notes', JSON.stringify(notes));
  return newNote;
}

/**
 * Updates an existing note in localStorage.
 * @param {string} id - The ID of the note to update.
 * @param {Partial<Omit<Note, 'id' | 'createdAt'>>} noteData - The updated data for the note.
 * @returns {Promise<Note | null>} A promise that resolves to the updated Note object or null if not found.
 */
export async function updateNote(id: string, noteData: Partial<Omit<Note, 'id' | 'createdAt'>>): Promise<Note | null> {
  const notes = await getNotes();
  const noteIndex = notes.findIndex(n => n.id === id);

  if (noteIndex === -1) {
    return null;
  }

  const updatedNote = {
    ...notes[noteIndex],
    ...noteData,
    lastModified: new Date().toISOString(),
    // Ensure title is updated if content changes and no title is provided
    title: noteData.content && !noteData.title ? generateTitle(noteData.content) : (noteData.title || notes[noteIndex].title),
  };

  notes[noteIndex] = updatedNote;
  localStorage.setItem('notes', JSON.stringify(notes));
  return updatedNote;
}

/**
 * Deletes a note by its ID from localStorage.
 * @param {string} id - The ID of the note to delete.
 * @returns {Promise<boolean>} A promise that resolves to true if the note was deleted, false otherwise.
 */
export async function deleteNote(id: string): Promise<boolean> {
  const notes = await getNotes();
  const initialLength = notes.length;
  const updatedNotes = notes.filter(n => n.id !== id);

  if (updatedNotes.length === initialLength) {
    return false; // Note not found
  }

  localStorage.setItem('notes', JSON.stringify(updatedNotes));
  return true;
}

// --- Helper Functions ---

/**
 * Generates a title for a note based on its content.
 * Uses the first line of content, or a timestamp if content is empty.
 * @param {string} content - The content of the note.
 * @returns {string} The generated title.
 */
function generateTitle(content: string): string {
  if (!content) {
    return `Untitled Note - ${new Date().toLocaleString()}`;
  }
  const firstLine = content.split('\n')[0];
  return firstLine.length > 50 ? firstLine.substring(0, 50) + '...' : firstLine;
}

// --- Type Definitions ---
// These would typically be in a separate types file, but included here for completeness.

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string; // ISO 8601 string
  lastModified: string; // ISO 8601 string
}