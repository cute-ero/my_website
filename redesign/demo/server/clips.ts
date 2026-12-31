// The voices' sentences, made once with Breader's own voice model (make/clips.mts) and kept in
// packs of a few dozen, in the order they are read. A pack is a few hundred kilobytes, so the next
// sentences are here before the voice reaches them.
export type Clip = [pack: number, from: number, bytes: number, samples: number];

export interface ClipIndex {
  rate: number;
  // Those that can read the whole book, for one voice or two.
  voices: string[];
  // By the sentence (nameOf), then by who says it.
  lines: Record<string, Record<string, Clip>>;
}

// FNV-1a, twice over from two starts: 64 bits tell a few thousand sentences apart.
function hash(text: string, start: number): string {
  let h = start;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export const nameOf = (text: string) => hash(text, 0x811c9dc5) + hash(text, 0x2f0b4c47);

/**
 * A sentence in the voice asked for. The cast can be given other voices than it was recorded with,
 * and then it is heard as it was: a reader gets the storyteller, anyone else their own first voice.
 */
export function clipFor(index: ClipIndex, voice: string, text: string): Clip | undefined {
  const said = index.lines[nameOf(text)];
  if (!said) return undefined;
  if (said[voice]) return said[voice];
  const clips = Object.values(said);
  return index.voices.includes(voice) ? clips[0] : clips.at(-1);
}
