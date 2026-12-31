import { json, type Ask, type Said } from './ask';

// GCP only ever sends JSON, so the app never asks it for pictures or the voice.
export function healthAnswer({ server, path }: Ask): Said {
  if (path !== '/health') return undefined;
  return json({ ok: true, busy: false, jsonOnly: server === 'gcp', egress: { near: false } });
}
