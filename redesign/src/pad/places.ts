import { BLOGS, noteById, sectionOf, SECTIONS, type Note, type Section } from '../lib/notes.ts';
import { isSamePage, type Place } from '../lib/place.ts';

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

/** Whether a phone shows another screen at the other place. The wide site asks `isSamePage`. */
export function isNewScreen(from: Place, to: Place): boolean {
  if (!isSamePage(from, to)) return true;

  const before = sectionAt(from);
  const after = sectionAt(to);
  if (before !== after) return true;
  // A list and a note in it. An address that names nothing shows the tiles, as the empty one does.
  return after !== undefined && from.item !== to.item;
}
