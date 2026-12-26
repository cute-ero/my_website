import { json, type Ask, type Said } from './ask';
import { keepMark } from './marks';

// Sync takes every change and has none of its own: the library lives in this browser.
function push({ body }: Ask): Said {
  const changes = body.mutations as Array<Record<string, any>>;
  for (const change of changes) {
    if (change.type === 'read.put' && change.read.mark) keepMark(change.bookId, change.read.mark);
  }
  return json({ rev: 1, lastMutationId: changes[changes.length - 1].id, rejected: [] });
}

export function syncAnswer(ask: Ask): Said {
  if (ask.path === '/v1/sync/push') return push(ask);
  if (ask.path === '/v1/sync/pull') return json({ rev: 1, books: [], reads: [], settings: null, lapsed: [] });
  return undefined;
}
