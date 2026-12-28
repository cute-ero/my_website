// Just enough of Mojo to color the one sample on the page.
export interface Word {
  text: string;
  kind: 'plain' | 'key' | 'text';
}

const PARTS = /("[^"]*")|\b(struct|var|def|raises|return)\b/g;

export function colorWords(line: string): Word[] {
  const words: Word[] = [];
  let from = 0;
  for (const match of line.matchAll(PARTS)) {
    if (match.index > from) words.push({ text: line.slice(from, match.index), kind: 'plain' });
    const kind = match[1] ? 'text' : 'key';
    words.push({ text: match[0], kind });
    from = match.index + match[0].length;
  }
  if (from < line.length) words.push({ text: line.slice(from), kind: 'plain' });
  return words;
}
