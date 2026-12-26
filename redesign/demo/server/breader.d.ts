// Breader's own notes code (server/src/lib/ai.ts), found by the build in the Breader checkout.
declare module 'breader/ai' {
  type At = [section: number, block: number] | null;
  export function cutAt(mark: unknown): At;
  export function revisitFor(ai: { made: string; revisit: unknown }, upTo: At): unknown;
  export function voicesFor(ai: unknown): unknown;
  export function castFor(ai: { made: string; voices: unknown; people: unknown }, upTo: At): unknown;
}
