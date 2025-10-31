import { Note } from '../types/note';

export const generateNoteTitle = (content: string): string => {
  if (!content) {
    return `Untitled Note - ${new Date().toLocaleDateString()}`;
  }
  const firstLine = content.split('\n')[0];
  return firstLine.length > 50 ? firstLine.substring(0, 50) + '...' : firstLine;
};