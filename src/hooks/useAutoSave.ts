import { useEffect } from 'react';
import { Note } from '../types/note';
import { generateNoteTitle } from '../utils/noteUtils';

interface UseAutoSaveProps {
  note: Note | null;
  onSave: (id: string, title: string, content: string) => void;
  debounceDelay?: number;
}

const useAutoSave = ({ note, onSave, debounceDelay = 2000 }: UseAutoSaveProps) => {
  useEffect(() => {
    if (!note) return;

    const handler = setTimeout(() => {
      const newTitle = generateNoteTitle(note.content);
      onSave(note.id, newTitle, note.content);
    }, debounceDelay);

    // Cleanup function to clear the timeout if the component unmounts or note changes
    return () => {
      clearTimeout(handler);
    };
  }, [note, onSave, debounceDelay]);
};

export default useAutoSave;