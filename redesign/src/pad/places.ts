import { BLOGS, INTERESTING, noteById, sectionOf, SECTIONS, type Note, type Section } from '../lib/notes.ts';
import type { Place } from '../lib/place.ts';
import type { Change } from '../lib/turn.ts';

// The places of the scratchpad on a phone. There a section has an address too, like /scratchpad#blogs.

/** The section that has the whole screen, with its list or one of its notes. The page of a blog is in none. */
export function sectionAt({ part, item, blog }: Place): Section | undefined {
  if (part !== 'scratchpad' || blog) return undefined;
  const note = noteById(item);
  return note ? sectionOf(note) : SECTIONS.find(({ id }) => id === item);
}

/** A blog has a page of its own, and every other note opens in its section. */
export function addressOfNote(section: Section, { id }: Note): string {
  return section === BLOGS ? `/scratchpad/${id}` : `/scratchpad#${id}`;
}

/** The section whose tile grows or shrinks in the turn between two places. The showcase grows out of
    Mildly Interesting. */
export const tileOf = (from: Place, to: Place): Section => sectionAt(to) ?? sectionAt(from) ?? INTERESTING;

/** How one place changes into another on a phone. What `turnOf` is for the wide site. */
export function phoneTurnOf(from: Place, to: Place): Change | undefined {
  if (from.part !== to.part) return `${from.part} ${to.part}`;
  if (from.part !== 'scratchpad') return undefined;

  if (from.blog !== to.blog) return 'dots';
  const before = sectionAt(from);
  const after = sectionAt(to);
  if (before !== after) return 'scratchpad scratchpad';
  // A list and a note in it. An address that names nothing shows the tiles, as the empty one does.
  if (after && from.item !== to.item) return 'dots';
  return undefined;
}
