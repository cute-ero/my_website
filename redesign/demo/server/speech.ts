import { json, refuse, type Ask, type Said } from './ask';
import { clipFor, type ClipIndex } from './clips';
import { ROOT } from './places';

const FOLDER = `${ROOT}/speech`;

let index: Promise<ClipIndex> | null = null;
const clips = () => (index ??= fetch(`${FOLDER}/index.json`).then((answer) => answer.json()));

const packs = new Map<number, Promise<ArrayBuffer>>();

function packAt(n: number): Promise<ArrayBuffer> {
  let pack = packs.get(n);
  if (!pack) {
    pack = fetch(`${FOLDER}/${n}.bin`).then((answer) => answer.arrayBuffer());
    packs.set(n, pack);
    // One that did not come is asked for again the next time.
    pack.catch(() => packs.delete(n));
  }
  return pack;
}

async function say(voice: string, text: string): Promise<Said> {
  const all = await clips();
  const clip = clipFor(all, voice, text);
  if (!clip) return refuse(400, 'speech_voice', 'This demo has no sound for that.');
  const [pack, from, bytes, samples] = clip;
  const sound = (await packAt(pack)).slice(from, from + bytes);
  const headers = { 'content-type': 'audio/webm', 'x-rate': String(all.rate), 'x-samples': String(samples) };
  return { response: new Response(sound, { headers }) };
}

export async function speechAnswer({ path, body }: Ask): Promise<Said> {
  switch (path) {
    case '/v1/speech':
      return json({ allowed: true, voices: (await clips()).voices });
    case '/v1/speech/ready':
      return json({ ready: true, loaded: 1, total: 1 });
    case '/v1/speech/say':
      return say(body.voice, body.text);
  }
  return undefined;
}
