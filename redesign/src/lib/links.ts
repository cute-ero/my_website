// A link inside a paragraph is written the Markdown way: [text](https://...).
export interface Piece {
  text: string;
  href?: string;
}

/** Whether an address leaves this site. Those open in a new tab. */
export const isOutside = (href: string) => /^https?:/.test(href);

const LINK = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g;

export function splitLinks(paragraph: string): Piece[] {
  const pieces: Piece[] = [];
  let from = 0;
  for (const match of paragraph.matchAll(LINK)) {
    if (match.index > from) pieces.push({ text: paragraph.slice(from, match.index) });
    pieces.push({ text: match[1], href: match[2] });
    from = match.index + match[0].length;
  }
  if (from < paragraph.length) pieces.push({ text: paragraph.slice(from) });
  return pieces;
}
