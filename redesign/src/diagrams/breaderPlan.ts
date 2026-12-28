import type { Plan } from './plans';

// The grid: the phone, what Cloudflare does, the servers, what each one keeps by it, the database.
const COLUMNS = [0, 18, 42, 66, 90];
const [PHONE, CLOUDFLARE, SERVERS, BESIDE, DATA] = COLUMNS;
const ROWS = [8, 29, 50, 71, 92];
const [ONE, TWO, THREE, FOUR, FIVE] = ROWS;

// Everything Breader runs on, as its own admin page names it. The phone beside the sheet is the
// app, so its wires leave from the sheet's left edge.
export const BREADER_PLAN: Plan = {
  nodes: [
    { id: 'app', name: 'App', x: PHONE, rows: ROWS, isElsewhere: true },

    { id: 'cdn', name: 'Cloudflare edge', about: 'Pages, covers', x: CLOUDFLARE, rows: [TWO], tells: 'Keeps pages and covers near every reader' },
    { id: 'site', name: 'breader.site', about: 'Cloudflare Pages', x: CLOUDFLARE, rows: [THREE], tells: 'Sends the app itself' },
    { id: 'r2', name: 'Cloudflare R2', about: 'Files, next pages', x: CLOUDFLARE, rows: [FOUR], tells: 'Keeps the books, and the pages read next' },

    { id: 'gcp', name: 'GCP', about: 'Oregon', x: SERVERS, rows: [ONE], tells: 'Answers readers in the Americas' },
    { id: 'home', name: 'ThinkPad', about: 'India', x: SERVERS, rows: [TWO, THREE], isMain: true, tells: 'My own laptop. It does nearly all the work' },
    { id: 'watcher', name: 'AWS watcher', about: 'Every minute', x: SERVERS, rows: [FOUR], tells: 'Asks if the ThinkPad is up, or wakes Azure' },
    { id: 'azure', name: 'Azure', about: 'Singapore', x: SERVERS, rows: [FIVE], isAsleep: true, tells: 'Sleeps until the ThinkPad goes quiet' },

    { id: 'gcpDb', name: 'GCP copy', about: 'Reads', x: BESIDE, rows: [ONE], isPassedBy: true, tells: 'So reads in Oregon stay in Oregon' },
    { id: 'homeDb', name: 'ThinkPad copy', about: 'Reads', x: BESIDE, rows: [TWO], isPassedBy: true, tells: 'So reads at home stay at home' },
    { id: 'manga', name: 'Manga sites', about: 'New pages', x: BESIDE, rows: [THREE], tells: 'Where new pages come from' },
    { id: 'modal', name: 'Modal', about: 'Voices, panels', x: BESIDE, rows: [FIVE], isAsleep: true, tells: 'Does the heavy work when Azure is up' },

    { id: 'supabase', name: 'Supabase', about: 'Mumbai', x: DATA, rows: [ONE, TWO], isMain: true, tells: 'The one place every write goes' },
  ],
  wires: [
    ['app', 'gcp'],
    ['app', 'home'],
    ['app', 'site'],
    ['app', 'r2'],
    ['app', 'azure'],
    ['gcp', 'supabase'],
    ['home', 'supabase'],
    ['home', 'manga'],
    ['home', 'watcher'],
    ['watcher', 'azure'],
    ['azure', 'modal'],
  ],
  runs: [
    {
      name: 'Open',
      says: 'Your library opens from the fastest server',
      steps: [
        { send: ['app>site'] },
        { send: ['site>app'] },
        { send: ['app>home', 'app>gcp'] },
        { send: ['home>homeDb'] },
        { send: ['homeDb>app'] },
      ],
    },
    {
      name: 'Add a book',
      says: 'The file goes to R2, the rest to Supabase',
      steps: [
        { send: ['app>r2'] },
        { send: ['app>home'] },
        { send: ['home>supabase'] },
        { send: ['supabase>homeDb', 'supabase>gcpDb'] },
      ],
    },
    {
      name: 'Turn a page',
      says: 'A new page is fetched once, for everyone',
      steps: [
        { send: ['app>home'] },
        { send: ['home>manga'] },
        { send: ['manga>home'] },
        { send: ['home>app'] },
      ],
    },
    {
      name: 'ThinkPad off',
      says: 'Oregon takes over, then AWS wakes Azure',
      off: ['home', 'homeDb'],
      steps: [
        { send: ['watcher>home'] },
        { send: ['app>gcp'] },
        { send: ['gcp>gcpDb'] },
        { send: ['watcher>azure'], awake: ['azure'] },
        { send: ['azure>modal'], awake: ['azure', 'modal'] },
        { send: ['modal>app'], awake: ['azure', 'modal'] },
      ],
    },
  ],
};

const READERS = { name: '10,000+', about: 'Readers worldwide', isElsewhere: false };

// The same map standing still, for a blog. Its readers have a box of their own in place of the
// phone, so the five columns are spread evenly.
export const BREADER_MAP: Plan = {
  ...BREADER_PLAN,
  nodes: BREADER_PLAN.nodes.map((node) => {
    const x = COLUMNS.indexOf(node.x) * 25;
    if (node.id === 'app') return { ...node, ...READERS, x };
    return { ...node, x };
  }),
  runs: [],
};
