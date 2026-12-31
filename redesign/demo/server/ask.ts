import type { ServerName } from './places';

// One thing the app asked a server for.
export interface Ask {
  server: ServerName;
  method: string;
  path: string;
  body: Record<string, any>;
}

// What a server says: JSON, a file of this site, or a response of its own. Undefined when it is
// not this part of the server that answers.
export type Said = { json: unknown } | { file: string } | { response: Response } | undefined;

// Said for whatever the real app can do and this one cannot.
export const NOT_HERE = 'That isn’t in this demo.';

export const json = (value: unknown): Said => ({ json: value });

export function refuse(status: number, code: string, message: string): Said {
  return { response: Response.json({ code, message }, { status }) };
}
