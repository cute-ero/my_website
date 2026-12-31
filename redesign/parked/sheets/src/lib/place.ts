export const PAGES = ['home', 'experience', 'projects', 'scratchpad'] as const;
export const FONTS = ['cover', 'serif', 'grotesk', 'wide'] as const;

export type Page = (typeof PAGES)[number];
export type Font = (typeof FONTS)[number];

// Where the address points: #projects/breader/voices is the voices view of Breader.
export interface Place {
  page: Page;
  item?: string;
  view?: string;
}

export type Places = Partial<Record<Page, Place>>;

export function readPlace(hash: string): Place {
  const [name, item, view] = hash.replace('#', '').split('/');
  const page = PAGES.find((known) => known === name) ?? 'home';
  return { page, item, view };
}

export function readFont(search: string): Font {
  const name = new URLSearchParams(search).get('font');
  return FONTS.find((font) => font === name) ?? 'cover';
}

// The thing an address names, or the first one when the name is missing or unknown.
export function pick<Thing extends { id: string }>(things: readonly Thing[], id: string | undefined): Thing {
  return things.find((thing) => thing.id === id) ?? things[0];
}
