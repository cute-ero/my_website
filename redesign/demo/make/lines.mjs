// Writes down every line the voices say in the book, as Breader's own app asks for them:
//   node lines.mjs <playwright dir> <silent.mp3> <out.json> [address of the demo]
// The app reads the whole book aloud with a clip of silence in place of each line, once with its
// cast, once with two voices and once with one. Four pages share each reading, to be quick.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const [playwright, silentFile, out, address = 'http://localhost:5180/breader/index.html'] = process.argv.slice(2);
const { chromium } = createRequire(`${playwright}/`)('playwright');
const silent = readFileSync(silentFile).toString('base64');

const WAYS = {
  cast: { count: 2, cast: true },
  two: { count: 2, cast: false },
  one: { count: 1, cast: false },
};
// Sections of the book: from its title page to the end of its licence.
const PARTS = [[1, 4], [5, 7], [8, 10], [11, 14]];
const QUIET_MS = 8_000;

// Runs in the page, before the app: notes each line asked for, and answers it with the silence.
function listen({ way, from, silent }) {
  const sound = Uint8Array.from(atob(silent), (c) => c.charCodeAt(0));
  const lines = [];
  Object.assign(window, { lines, heardAt: Date.now(), section: from });
  let real = window.fetch;
  const heard = (input, init) => {
    if (String(input).endsWith('/v1/sync/push')) {
      const places = JSON.parse(init.body).mutations.filter((change) => change.read?.pos);
      for (const { read } of places) window.section = read.pos.section;
    }
    if (!String(input).endsWith('/v1/speech/say')) return real(input, init);
    lines.push(JSON.parse(init.body));
    window.heardAt = Date.now();
    const headers = { 'content-type': 'audio/mpeg', 'x-rate': '24000', 'x-samples': '1000' };
    return Promise.resolve(new Response(sound, { headers }));
  };
  // The pretend server puts its own fetch in place of the browser's: this goes in front of that one.
  let front = real;
  const setFetch = (next) => {
    real = next;
    front = heard;
  };
  Object.defineProperty(window, 'fetch', { get: () => front, set: setFetch });

  const setItem = localStorage.setItem.bind(localStorage);
  Storage.prototype.setItem = function (key, value) {
    if (key === 'breader.voice.v5') {
      value = JSON.stringify({ ...JSON.parse(value), mode: 'normal', count: { normal: way.count, immersive: way.count } });
    }
    if (key === 'breader.cast.v3') value = JSON.stringify({ ...JSON.parse(value), on: way.cast });
    setItem(key, value);
  };
  const put = IDBObjectStore.prototype.put;
  IDBObjectStore.prototype.put = function (value, key) {
    if (key === 'reads' && value.alice && !window.placed) {
      window.placed = true;
      value.alice.pos = { section: from, block: 0, offset: 0 };
    }
    return put.call(this, value, key);
  };
}

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });

async function readPart(name, [from, to]) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 760 } });
  const page = await context.newPage();
  await page.addInitScript(listen, { way: WAYS[name], from, silent });
  await page.goto(`${address}#/read/alice`);
  await page.getByRole('button', { name: 'Read aloud' }).click({ timeout: 10_000 });
  // Until the page has gone past its part, or nothing more is asked for.
  for (;;) {
    await page.waitForTimeout(500);
    const { quiet, section } = await page.evaluate(() => ({ quiet: Date.now() - window.heardAt, section: window.section }));
    if (section > to || quiet > QUIET_MS) break;
  }
  const lines = await page.evaluate(() => window.lines);
  console.log(`${name} ${from}-${to}: ${lines.length} lines`);
  await context.close();
  return lines.map((line) => ({ ...line, way: name, from }));
}

const jobs = Object.keys(WAYS).flatMap((name) => PARTS.map((part) => readPart(name, part)));
const all = (await Promise.all(jobs)).flat();
await browser.close();

const once = new Map();
for (const line of all) once.set(`${line.voice}\n${line.text}`, once.get(`${line.voice}\n${line.text}`) ?? line);
writeFileSync(out, JSON.stringify([...once.values()], null, 1));
console.log(`${once.size} different lines`);
