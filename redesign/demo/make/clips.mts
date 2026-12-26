// Says every line of the book once, with Breader's own voice model and the voices it was cast with,
// and packs the sound for the demo. Needs ffmpeg.
//   npx tsx clips.mts <breader> <model files dir> <voices dir> <lines.json> <out dir>
import { spawnSync } from 'node:child_process';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { nameOf, type ClipIndex } from '../server/clips.ts';

interface Line {
  voice: string;
  text: string;
}
interface Clip {
  sound: Uint8Array;
  samples: number;
}

const THREADS = 7;
// A pack holds about a minute and a half, so the first line of a page comes quickly.
const PACK_BYTES = 256 * 1024;

// Opus in WebM: half the size of an MP3 that sounds as good, and every browser of the last years
// reads it.
const KBPS = 20;

const [breader, modelDir, voicesDir, linesFile, outDir] = process.argv.slice(2);

async function fileNamed(dir: string, start: string, end: string): Promise<Uint8Array> {
  const file = (await readdir(dir)).find((name) => name.includes(start) && name.endsWith(end));
  if (!file) throw new Error(`No ${start}…${end} in ${dir}`);
  return readFile(join(dir, file));
}

function opusOf(samples: Float32Array, rate: number): Uint8Array {
  const from = ['-f', 'f32le', '-ar', String(rate), '-ac', '1', '-i', '-'];
  const voice = ['-c:a', 'libopus', '-b:a', `${KBPS}k`, '-application', 'voip', '-frame_duration', '60'];
  const plain = ['-map_metadata', '-1', '-fflags', '+bitexact', '-f', 'webm', '-'];
  const done = spawnSync('ffmpeg', ['-v', 'error', ...from, ...voice, ...plain], {
    input: new Uint8Array(samples.buffer),
    maxBuffer: 1 << 26,
  });
  if (done.status !== 0) throw new Error(done.stderr.toString());
  return done.stdout;
}

async function work() {
  const { Phonon, PHONON_RATE } = await import(join(breader, 'shared/src/speech.ts'));
  const phonon = await Phonon.load(
    {
      wasm: await fileNamed(modelDir, 'phonon_tts_bg', '.wasm'),
      model: await fileNamed(modelDir, 'phonon-31m-en', '.gguf'),
      tokenizer: await fileNamed(modelDir, 'phonon-31m-en.tokenizer', '.json'),
      config: await fileNamed(modelDir, 'phonon-31m-en.config', '.json'),
    },
    'en',
  );
  parentPort!.on('message', async ({ i, line }: { i: number; line: Line }) => {
    if (!phonon.hasVoice(line.voice)) {
      const id = line.voice.split(':')[1];
      phonon.addVoice(line.voice, await fileNamed(voicesDir, `${id}.`, '.safetensors'));
    }
    const samples: Float32Array = await phonon.say(line.voice, line.text);
    parentPort!.postMessage({ i, sound: opusOf(samples, PHONON_RATE), samples: samples.length });
  });
}

function sayAll(lines: Line[]): Promise<Clip[]> {
  const clips: Clip[] = new Array(lines.length);
  let next = 0;
  let done = 0;
  return new Promise((finish, failed) => {
    for (let t = 0; t < THREADS; t++) {
      const worker = new Worker(fileURLToPath(import.meta.url), { argv: process.argv.slice(2), workerData: 'say', execArgv: process.execArgv });
      const give = () => {
        if (next < lines.length) worker.postMessage({ i: next, line: lines[next++] });
        else void worker.terminate();
      };
      worker.on('error', failed);
      worker.on('message', ({ i, sound, samples }) => {
        clips[i] = { sound, samples };
        done++;
        if (done % 500 === 0) console.log(`${done} of ${lines.length}`);
        if (done === lines.length) finish(clips);
        give();
      });
      give();
    }
  });
}

async function pack(lines: Line[], clips: Clip[]) {
  const index: ClipIndex = { rate: 24_000, voices: ['phonon:everly', 'phonon:miles'], lines: {} };
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  let n = 0;
  let parts: Uint8Array[] = [];
  let size = 0;
  const close = async () => {
    if (parts.length > 0) await writeFile(join(outDir, `${n}.bin`), Buffer.concat(parts));
    n++;
    parts = [];
    size = 0;
  };
  for (const [i, { voice, text }] of lines.entries()) {
    const { sound, samples } = clips[i];
    if (size + sound.length > PACK_BYTES) await close();
    index.lines[nameOf(text)] ??= {};
    index.lines[nameOf(text)][voice] = [n, size, sound.length, samples];
    parts.push(sound);
    size += sound.length;
  }
  await close();
  await writeFile(join(outDir, 'index.json'), JSON.stringify(index));
  const seconds = clips.reduce((sum, clip) => sum + clip.samples, 0) / 24_000;
  const bytes = clips.reduce((sum, clip) => sum + clip.sound.length, 0);
  console.log(`${lines.length} lines, ${(seconds / 3600).toFixed(2)} hours, ${(bytes / 1e6).toFixed(1)} MB, ${n} packs`);
}

if (isMainThread) {
  const lines: Line[] = JSON.parse(await readFile(linesFile, 'utf8'));
  await pack(lines, await sayAll(lines));
} else if (workerData === 'say') {
  await work();
}
