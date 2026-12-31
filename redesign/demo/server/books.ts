import manga from '../manga.json';
import { ROOT } from './places';

// The two things on the shelf: a book out of copyright, which Breader ships as a sample, and a
// manga its author gave away.
export const ALICE = 'alice';
export const BLACK_JACK = 'black-jack';

// Breader names a series by the number of the site it is on and its address there.
export const SERIES = 'sw:810:black-jack';
export const COVER = `${ROOT}/manga/cover.webp`;

const HOUR = 3_600_000;

export function shelf(now: number) {
  return [
    {
      id: ALICE,
      title: 'Alice’s Adventures in Wonderland',
      author: 'Lewis Carroll',
      format: 'EPUB',
      source: 'sample',
      url: `${ROOT}/samples/alice.epub`,
      shared: false,
      addedAt: now - 48 * HOUR,
      words: 26_369,
      color: 'rose',
      lang: 'en',
      adult: false,
      progress: 0,
      line: 'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do',
      lastOpened: now - HOUR,
    },
    {
      id: BLACK_JACK,
      title: manga.title,
      author: manga.author,
      format: 'CBZ',
      source: 'remote',
      url: SERIES,
      shared: false,
      addedAt: now - 24 * HOUR,
      words: 0,
      color: 'graphite',
      hasCover: true,
      adult: false,
      progress: 0,
      line: '',
      lastOpened: now - 2 * HOUR,
    },
  ];
}
