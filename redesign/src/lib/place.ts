export const PARTS = ['home', 'showcase', 'scratchpad'] as const;

export type Part = (typeof PARTS)[number];

// Where the address points: #home/jello is home with Jello open, #showcase/pde is the
// showcase at the PDE window and #scratchpad/<note> is one note.
export interface Place {
  part: Part;
  item?: string;
}

export function readPlace(hash: string): Place {
  const [name, item] = hash.replace('#', '').split('/');
  const part = PARTS.find((known) => known === name) ?? 'home';
  return { part, item: item || undefined };
}
