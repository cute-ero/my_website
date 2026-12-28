import type { Note } from '../../lib/notes';

// The last word of a sentence stays next to the one before it, so a title breaks
// between "Gemini." and "Fuck You." and nowhere else.
export function titleOf(note: Note) {
  return note.name.replace(/ (\S+\.)(?= |$)/g, '\u00a0$1');
}
