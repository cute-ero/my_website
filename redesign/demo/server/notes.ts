import { castFor, cutAt, revisitFor, voicesFor } from 'breader/ai';
import { json, refuse, type Ask, type Said } from './ask';
import { ALICE } from './books';
import { marksNow } from './marks';
import { ROOT } from './places';

// Alice's notes, voices and cast, cut by Breader's own code to where the reader has read. They come
// from the file Breader's marker makes of a book (data/alice.json), fetched the first time.
let file: Promise<any> | null = null;
const notes = () => (file ??= fetch(`${ROOT}/alice.json`).then((answer) => answer.json()));

// Music is done with, and made nothing: the app then shows its AI as finished.
const status = (made: string) => ({ made, revisit: true, voices: true, music: false, done: ['marks', 'music', 'notes'], now: [] });

export async function notesAnswer({ path }: Ask): Promise<Said> {
  if (path === '/v1/ai/first') return json({ bookId: null });
  const asked = path.match(/^\/v1\/books\/([^/]+)\/(ai|revisit|voices|cast|music)$/);
  if (!asked) return undefined;
  const [, book, part] = asked;
  if (book !== ALICE) return json({ made: null, revisit: false, voices: false, music: false, now: [] });
  const ai = await notes();
  const upTo = cutAt(marksNow()[book]);
  switch (part) {
    case 'ai':
      return json(status(ai.made));
    case 'revisit':
      return json(revisitFor(ai, upTo));
    case 'voices':
      return json(voicesFor(ai));
    case 'cast':
      return json(castFor({ made: ai.made, voices: ai.voices, people: ai.revisit.people }, upTo));
  }
  return refuse(404, 'not_found', 'There is no music for this book.');
}
