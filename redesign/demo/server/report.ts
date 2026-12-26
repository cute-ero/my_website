import { SERVERS, type ServerName } from './places';

// The page around the demo hears of every ask, and draws it on its diagram. It can turn a server
// off, and the app then finds its way to another, as it does for real. And it can hush the app,
// when it is scrolled away.
export interface AskReport {
  type: 'breader:ask';
  server: ServerName;
  method: string;
  path: string;
  answered: boolean;
}

export type Order = { type: 'breader:off'; servers: ServerName[] } | { type: 'breader:hush' };

let off: ServerName[] = [];

export const isOff = (server: ServerName) => off.includes(server);

// Presses the app's own pause button, if it is reading aloud.
function hush() {
  document.querySelector<HTMLButtonElement>('button[aria-label^="Pause the"]')?.click();
}

export function hearOrders() {
  window.addEventListener('message', ({ origin, data }: MessageEvent<Order | undefined>) => {
    if (origin !== location.origin) return;
    if (data?.type === 'breader:off') off = SERVERS.filter((server) => data.servers.includes(server));
    if (data?.type === 'breader:hush') hush();
  });
}

export function tell(server: ServerName, method: string, path: string) {
  if (window.parent === window) return;
  const report: AskReport = { type: 'breader:ask', server, method, path, answered: !isOff(server) };
  window.parent.postMessage(report, location.origin);
}
