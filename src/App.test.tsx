import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import App from './App';

// Mock localStorage
const localStorageMock = (() => {
  let store: { [key: string]: string };
  store = {};
  return {
    getItem: vi.fn((key) => store[key] || null),
    setItem: vi.fn((key, value) => {
      store[key] = value.toString();
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    render(<App />);
  });

  it('should render the main components', () => {
    expect(screen.getByText('Notes')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /New Note/i })).toBeInTheDocument();
  });

  it('should create a new note', async () => {
    fireEvent.click(screen.getByRole('button', { name: /New Note/i }));
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Note Title/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/Start writing your note.../i)).toBeInTheDocument();
    });
    expect(localStorage.setItem).toHaveBeenCalledWith('notes', expect.any(String));
  });

  it('should edit and save a note', async () => {
    fireEvent.click(screen.getByRole('button', { name: /New Note/i }));
    const noteTitleInput = screen.getByPlaceholderText(/Note Title/i);
    const noteContentTextarea = screen.getByPlaceholderText(/Start writing your note.../i);

    fireEvent.change(noteTitleInput, { target: { value: 'My First Note' } });
    fireEvent.change(noteContentTextarea, { target: { value: 'This is the content of my first note.' } });

    await waitFor(() => {
      expect(noteTitleInput).toHaveValue('My First Note');
      expect(noteContentTextarea).toHaveValue('This is the content of my first note.');
    });
    // Wait for the localStorage update to be reflected in the UI
    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalledTimes(2); // Once for creation, once for edit
    });
  });

  it('should delete a note', async () => {
    fireEvent.click(screen.getByRole('button', { name: /New Note/i }));
    const deleteButton = screen.getByText('X');
    fireEvent.click(deleteButton);

    await waitFor(() => {
      // After deletion, the note title should not be in the document
      expect(screen.queryByText('My First Note')).not.toBeInTheDocument();
    });
    expect(localStorage.setItem).toHaveBeenCalledTimes(2); // Once for creation, once for deletion
  });

  it('should display notes from localStorage on load', () => {
    const mockNotes = [
      {
        id: '123',
        title: 'Existing Note',
        content: 'Content of existing note.',
        createdAt: Date.now(),
        lastModified: Date.now(),
      },
    ];
    localStorage.setItem('notes', JSON.stringify(mockNotes));
    render(<App />); // Re-render to load from mock localStorage

    expect(screen.getByText('Existing Note')).toBeInTheDocument();
  });
});