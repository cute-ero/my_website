import { answer } from './answer';
import type { Ask } from './ask';
import { refuseOutside } from './outside';
import { readAddress, ROOT } from './places';
import { isOff, tell } from './report';

// Every fetch the app makes comes through here. One to a server is answered in the page, one for a
// file Breader keeps at its own root is found under /breader/, and one to another site is refused.
const AT_BREADERS_ROOT = /^\/(samples|voices|panels)\//;

// What Cloudflare says when the computer behind its tunnel is away.
const AWAY = 530;

function askOf(server: Ask['server'], asked: string, init: RequestInit | undefined): Ask {
  let body = {};
  if (typeof init?.body === 'string') body = JSON.parse(init.body);
  return { server, method: init?.method ?? 'GET', path: decodeURIComponent(asked), body };
}

export function openDoors() {
  const realFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    refuseOutside(input);
    if (input instanceof Request) return realFetch(input, init);
    const address = new URL(input, location.href);
    if (AT_BREADERS_ROOT.test(address.pathname)) return realFetch(ROOT + address.pathname, init);

    const server = readAddress(address.pathname);
    if (!server) return realFetch(input, init);
    const ask = askOf(server.server, server.asked, init);
    tell(ask.server, ask.method, ask.path);
    if (isOff(ask.server)) return new Response(null, { status: AWAY });
    return answer(ask);
  };
}
