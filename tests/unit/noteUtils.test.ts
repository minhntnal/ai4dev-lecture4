import { generateNoteTitle } from '../../src/utils/noteUtils';
import { Note } from '../../src/types/note';

describe('noteUtils', () => {
  it('should generate a title based on content', () => {
    const note: Note = {
      id: '1',
      title: '',
      content: 'This is a test note content.',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const title = generateNoteTitle(note.content);
    expect(title).toBe('This is a test note content.');
  });

  it('should generate a title based on timestamp if content is empty', () => {
    const now = new Date();
    const note: Note = {
      id: '2',
      title: '',
      content: '',
      createdAt: now,
      updatedAt: now,
    };
    const title = generateNoteTitle(note.content);
    expect(title).toBe(`Untitled Note - ${now.toLocaleDateString()}`);
  });
});