import { ACCOUNT, LIBRARY_ID } from './account';
import { ALICE, BLACK_JACK, COVER, shelf } from './books';
import { forgetMarks, keepMark } from './marks';

// The library as it is found the first time: two titles, signed in, the AI on for the book, its
// whole cast reading it, and the manga read a panel at a time. After that it is the visitor's own.
// Raise this when what is seeded changes, and every visitor gets the new one.
const VERSION = '4';
const SEEDED = 'breader.demo.version';

// The book is open at A Mad Tea-Party, where four of the cast talk at once and there is already
// something to look back at.
const TEA_PARTY = {
  pos: { section: 8, block: 1, offset: 0 },
  progress: 0.51,
  line: 'A Mad Tea-Party',
};

// The book opens in pages. The manga opens left to right, a panel at a time.
const READER = {
  v: 6,
  style: 'book',
  mangaDir: 'ltr',
  mangaOwn: { [BLACK_JACK]: { dir: 'ltr', layout: 'panels', narrow: 'panels' } },
};

const PREFS: Record<string, unknown> = {
  'breader.account.v1': ACCOUNT,
  'breader.cast.v3': { on: true },
  'breader.manga.coversOnly.v1': false,
  'breader.play.nudged.v1': true,
  'breader.play.voices-seen.v1': true,
  'breader.reader.v1': READER,
  'breader.voice.v5': { mode: 'immersive', count: { normal: 2, immersive: 2 }, paceKept: true, music: false, server: true },
};

const LIBRARY_KEY = 'BRDR-DEM0-DEM0-DEM0-DEM0-DEM0';

function open(): Promise<IDBDatabase> {
  return new Promise((done, failed) => {
    const asked = indexedDB.open('breader');
    asked.onupgradeneeded = () => asked.result.createObjectStore('kv');
    asked.onsuccess = () => done(asked.result);
    asked.onerror = () => failed(asked.error);
  });
}

function write(db: IDBDatabase, fill: (store: IDBObjectStore) => void): Promise<void> {
  return new Promise((done, failed) => {
    const change = db.transaction('kv', 'readwrite');
    fill(change.objectStore('kv'));
    change.oncomplete = () => done();
    change.onabort = () => failed(change.error);
  });
}

const syncState = () => ({
  libraryId: LIBRARY_ID,
  clientId: crypto.randomUUID(),
  nextId: 1,
  rev: 1,
  fields: 4,
  registered: true,
  needsSnapshot: false,
  outbox: [],
  uploads: [],
});

function forget() {
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith('breader.')) localStorage.removeItem(key);
  }
  forgetMarks();
}

export async function seed() {
  if (localStorage.getItem(SEEDED) === VERSION) return;
  forget();
  keepMark(ALICE, TEA_PARTY);
  const cover = await fetch(COVER).then((answer) => answer.blob());
  const library = {
    records: shelf(Date.now()),
    reads: { [ALICE]: { ...TEA_PARTY, lastOpened: Date.now(), mark: TEA_PARTY } },
    edits: { [ALICE]: { ai: true } },
    libraryKey: LIBRARY_KEY,
    sync: syncState(),
  };
  const db = await open();
  await write(db, (store) => {
    store.clear();
    for (const [key, value] of Object.entries(library)) store.put(value, key);
  });
  // A private window of Safari cannot keep a picture. Everything else works without this one.
  await write(db, (store) => store.put(cover, `cover:${BLACK_JACK}`)).catch(() => {});
  db.close();
  for (const [key, value] of Object.entries(PREFS)) localStorage.setItem(key, JSON.stringify(value));
  localStorage.setItem(SEEDED, VERSION);
}
