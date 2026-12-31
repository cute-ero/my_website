import { splitLinks } from './links.ts';
import type { Note } from './notes.ts';

// The pace of someone who takes in every name and number, which is about as fast as one talks.
const WORDS_A_MINUTE = 150;
// A map has a dozen boxes, and wires to follow between them.
const MINUTES_OF_MAP = 1;

function wordsOf(text: string): number {
  const shown = splitLinks(text)
    .map((piece) => piece.text)
    .join('');
  return shown.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

/** How long a blog takes with everything in it: its words, its map and its video. */
export function minutesOf({ name, line = '', body, map, video }: Note): number {
  const words = [name, line, ...body].reduce((sum, text) => sum + wordsOf(text), 0);
  const looking = map ? MINUTES_OF_MAP : 0;
  const watching = video ? video.seconds / 60 : 0;
  return Math.ceil(words / WORDS_A_MINUTE + looking + watching);
}
