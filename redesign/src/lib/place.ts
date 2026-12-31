export const PARTS = ['home', 'showcase', 'scratchpad'] as const;

export type Part = (typeof PARTS)[number];

// Where the address points. Home and the showcase share one page: /#home/jello is home with Jello
// open, /#showcase/pde is the showcase at the PDE window. The scratchpad has the addresses of the
// live site, so old links go on working: /scratchpad is all of it, /scratchpad#heisenbug the same
// with that note open, and /scratchpad/<blog> is one blog alone on its page.
export interface Place {
  part: Part;
  item?: string;
  blog?: string;
}

export function readPlace(address: string): Place {
  const [path, hash = ''] = address.split('#');
  const [folder, blog] = path.split('/').filter(Boolean);
  if (folder === 'scratchpad') return { part: 'scratchpad', item: hash || undefined, blog };

  const [name, item] = hash.split('/');
  const part = PARTS.find((known) => known === name) ?? 'home';
  return { part, item: item || undefined };
}

/** The address of a part, from anywhere on the site. */
export function addressOf(part: Part): string {
  return part === 'scratchpad' ? '/scratchpad' : `/#${part}`;
}

/** Whether two places are on the same page, so nothing has to scroll back to the top. */
export function isSamePage(one: Place, other: Place): boolean {
  return one.part === other.part && one.blog === other.blog;
}
