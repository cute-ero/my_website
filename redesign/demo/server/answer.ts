import { accountAnswer } from './account';
import { NOT_HERE, refuse, type Ask, type Said } from './ask';
import { healthAnswer } from './health';
import { mangaAnswer } from './manga';
import { notesAnswer } from './notes';
import { panelsAnswer } from './panels';
import { restAnswer } from './rest';
import { speechAnswer } from './speech';
import { syncAnswer } from './sync';

const PARTS = [healthAnswer, accountAnswer, syncAnswer, notesAnswer, speechAnswer, panelsAnswer, mangaAnswer, restAnswer];

// What the pretend server says to one ask: the first of its parts that knows the address.
export async function answer(ask: Ask): Promise<Response> {
  let said: Said;
  for (const part of PARTS) {
    said = await part(ask);
    if (said) break;
  }
  if (!said) {
    console.warn(`The demo has no answer for ${ask.method} ${ask.path}`);
    said = refuse(404, 'not_found', NOT_HERE);
  }
  if ('json' in said!) return Response.json(said.json);
  if ('file' in said!) return fetch(said.file);
  return said!.response;
}
