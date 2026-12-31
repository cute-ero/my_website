import { ABOUT_ME, EXPERIENCE, itemOf, PROJECTS, type Item } from '../lib/glance.ts';

const ME: Item = { id: 'me', name: 'About Me', about: '', points: ABOUT_ME };

// As on the wide home, the jobs are on one side of About Me and the projects on the other. The wheel
// goes round, so the last project is beside the first job.
export const NAMES: Item[] = [...EXPERIENCE.toReversed(), ME, ...PROJECTS];

export const isMe = (item: Item) => item === ME;

/** The job or project the address asks for. Without one, or with one nobody knows, it is about me. */
export const pickedBy = (id: string | undefined): Item => itemOf(id) ?? ME;

export function addressOf(item: Item): string {
  if (isMe(item)) return '/#home';
  return `/#home/${item.id}`;
}
