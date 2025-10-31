# Quickstart: Note-Taking Application

## Phase 1: Design & Contracts

### Overview

This document provides a quick overview of how to use the Note-Taking Application.

### Core Features

*   **Create a New Note**: Click the "New Note" button to create a new, empty note.
*   **View and Edit an Existing Note**: Click on a note in the list to view and edit its content.
*   **Automatic Saving**: Notes are automatically saved as you type.
*   **Delete a Note**: Click the "Delete" button to delete a note. A confirmation prompt will appear.

### API Contracts (localStorage)

The application uses the browser's `localStorage` API for data persistence. The following functions are available:

*   `getNotes()`: Retrieves all notes.
*   `getNote(id)`: Retrieves a single note by its ID.
*   `createNote(noteData)`: Creates a new note.
*   `updateNote(id, noteData)`: Updates an existing note.
*   `deleteNote(id)`: Deletes a note.

Refer to `contracts/api.ts` for detailed API contracts.