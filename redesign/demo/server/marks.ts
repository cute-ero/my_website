// How far the reader has really read each book. The app sends it as they read, and the notes and
// the cast are cut there, so nothing further on is given away.
export interface Mark {
  pos: { section: number; block: number; offset: number };
  progress: number;
  n?: number;
}

const KEY = 'breader.demo.marks';

export function marksNow(): Record<string, Mark> {
  return JSON.parse(localStorage.getItem(KEY) ?? '{}');
}

export function keepMark(book: string, mark: Mark) {
  localStorage.setItem(KEY, JSON.stringify({ ...marksNow(), [book]: mark }));
}

export const forgetMarks = () => localStorage.removeItem(KEY);
