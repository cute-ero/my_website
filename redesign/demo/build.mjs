// Builds the showcase's copy of Breader into public/breader:
//   node demo/build.mjs <breader checkout, with its packages installed>
// The book's notes, the voice's clips and the manga stay there between builds (demo/make made them).
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const demo = dirname(fileURLToPath(import.meta.url));
const out = join(demo, '../public/breader');
const breader = resolve(process.argv[2] ?? '');

function run(program, args, options) {
  const done = spawnSync(program, args, { stdio: 'inherit', ...options });
  if (done.status !== 0) process.exit(done.status ?? 1);
}

function copyInto(folder, files, from) {
  mkdirSync(join(out, folder), { recursive: true });
  for (const file of files) copyFileSync(join(from, file), join(out, folder, file));
}

rmSync(join(out, 'assets'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// The app.
run(join(breader, 'node_modules/.bin/vite'), ['build', '--config', join(demo, 'app.config.ts'), '--logLevel', 'warn'], {
  cwd: join(breader, 'frontend'),
  env: {
    ...process.env,
    BREADER: breader,
    VITE_API_SERVERS: '/breader/home,/breader/gcp',
    VITE_API_STANDBY: '/breader/azure',
    VITE_API_JSON_ONLY: '/breader/gcp',
  },
});

// The pretend server, one plain script that runs before it.
run(join(demo, '../node_modules/.bin/esbuild'), [
  join(demo, 'server/start.ts'),
  '--bundle',
  '--minify',
  '--format=iife',
  '--target=es2022',
  `--alias:breader/ai=${join(breader, 'server/src/lib/ai.ts')}`,
  `--alias:@breader/shared=${join(breader, 'shared/src/ai.ts')}`,
  `--alias:node:crypto=${join(demo, 'server/hash.ts')}`,
  `--outfile=${join(out, 'pretend.js')}`,
]);

// The app's workers, each with the demo's own fetch in front.
const first = join(out, 'worker.js');
run(join(demo, '../node_modules/.bin/esbuild'), [join(demo, 'server/worker.ts'), '--bundle', '--minify', '--format=iife', `--outfile=${first}`]);
const assets = join(out, 'assets');
for (const file of readdirSync(assets)) {
  if (!file.includes('.worker-')) continue;
  const worker = join(assets, file);
  writeFileSync(worker, readFileSync(first, 'utf8') + readFileSync(worker, 'utf8'));
}
rmSync(first);

// The files it serves from its own root.
const files = join(breader, 'frontend/public');
copyInto('samples', ['alice.epub'], join(files, 'samples'));
copyInto('.', ['favicon.svg'], files);

// Covers are asked for by <img>, so they are real files at the servers' addresses.
const cover = 'v1/manga/source/sw:810:black-jack';
for (const server of ['home', 'azure']) {
  mkdirSync(join(out, server, cover), { recursive: true });
  copyFileSync(join(out, 'manga/cover.webp'), join(out, server, cover, 'cover'));
}

// A short sample of each English voice, for the voice sheet.
const { VOICES } = await import(join(breader, 'shared/src/voices.ts'));
const english = VOICES.filter((voice) => voice.lang === 'en').map((voice) => `${voice.key.replace(':', '-')}-`);
const samples = readdirSync(join(files, 'voices')).filter((file) => english.some((name) => file.startsWith(name)));
rmSync(join(out, 'voices'), { recursive: true, force: true });
copyInto('voices', samples, join(files, 'voices'));
