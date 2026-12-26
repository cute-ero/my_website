import type { Path } from './plans';

// What the Breader in the phone asks its servers for (demo/server/report.ts tells it), as things
// that travel on the map.
export type ServerName = 'home' | 'gcp' | 'azure';

export const SERVERS: ServerName[] = ['home', 'gcp', 'azure'];

export interface Ask {
  server: ServerName;
  method: string;
  path: string;
  answered: boolean;
}

export type Kind = 'away' | 'page' | 'voice' | 'panels' | 'write' | 'read';

// Told apart by address. Null for what is too small to draw.
const KINDS: [RegExp, Kind | null][] = [
  [/^\/health$/, null],
  [/^\/v1\/panels\/seat/, null],
  [/^\/v1\/speech\/say$/, 'voice'],
  [/^\/v1\/panels\//, 'panels'],
  [/^\/v1\/manga\/source\/chapter\/[^/]+\/\d+$/, 'page'],
  [/^\/v1\/sync\/push$/, 'write'],
];

export function kindOf({ path, answered }: Ask): Kind | null {
  if (!answered) return 'away';
  const known = KINDS.find(([address]) => address.test(path));
  if (known) return known[1];
  return 'read';
}

type Paths = Partial<Record<Kind, Path>>;

const FROM_HOME: Paths = {
  page: {
    says: 'The next page comes from the edge',
    steps: [{ send: ['app>cdn'] }, { send: ['cdn>app'] }],
  },
  voice: {
    says: 'The ThinkPad reads the next line aloud',
    steps: [{ send: ['app>home'] }, { send: ['home>app'] }],
  },
  panels: {
    says: 'The ThinkPad finds the panels on the page',
    steps: [{ send: ['app>home'] }, { send: ['home>app'] }],
  },
  write: {
    says: 'Your place is saved in Supabase',
    steps: [{ send: ['app>home'] }, { send: ['home>supabase'] }, { send: ['supabase>homeDb', 'supabase>gcpDb'] }],
  },
  read: {
    says: 'The ThinkPad answers from its own copy',
    steps: [{ send: ['app>home'] }, { send: ['home>homeDb'] }, { send: ['home>app'] }],
  },
};

const FROM_GCP: Paths = {
  write: {
    says: 'Your place is saved through Oregon',
    steps: [{ send: ['app>gcp'] }, { send: ['gcp>supabase'] }],
  },
  read: {
    says: 'Oregon answers from its own copy',
    steps: [{ send: ['app>gcp'] }, { send: ['gcp>gcpDb'] }, { send: ['gcp>app'] }],
  },
};

const FROM_AZURE: Paths = {
  page: {
    says: 'The next page comes from Azure',
    steps: [{ send: ['app>azure'] }, { send: ['azure>app'] }],
  },
  voice: {
    says: 'Modal reads the next line aloud for Azure',
    steps: [{ send: ['app>azure'] }, { send: ['azure>modal'] }, { send: ['azure>app'] }],
  },
  panels: {
    says: 'Modal finds the panels for Azure',
    steps: [{ send: ['app>azure'] }, { send: ['azure>modal'] }, { send: ['azure>app'] }],
  },
  read: {
    says: 'Azure answers for the ThinkPad',
    steps: [{ send: ['app>azure'] }, { send: ['azure>app'] }],
  },
};

const FROM = { home: FROM_HOME, gcp: FROM_GCP, azure: FROM_AZURE };

export function pathOf(ask: Ask): Path | undefined {
  const kind = kindOf(ask);
  if (!kind) return undefined;
  // Nothing is said about a server that is off: the one that answers instead has the words.
  if (kind === 'away') return { steps: [{ send: [`app>${ask.server}`] }] };
  return FROM[ask.server][kind];
}
