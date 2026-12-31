// Where the demo is served from, and the three pretend servers. The servers are folders of this
// site that hold nothing: every ask to one is answered in the page (doors.ts), so nothing ever
// leaves for the real Breader.
export const ROOT = '/breader';

export type ServerName = 'home' | 'gcp' | 'azure';
export const SERVERS: ServerName[] = ['home', 'gcp', 'azure'];

export const addressOf = (server: ServerName) => `${ROOT}/${server}`;

// The server an address is on, and what is asked of it.
export function readAddress(path: string): { server: ServerName; asked: string } | null {
  for (const server of SERVERS) {
    const start = addressOf(server);
    if (path.startsWith(`${start}/`)) return { server, asked: path.slice(start.length) };
  }
  return null;
}
