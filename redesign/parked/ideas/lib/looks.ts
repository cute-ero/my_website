export const PAGES = ['home', 'experience', 'projects', 'scratchpad'] as const;
export const FONTS = ['cover', 'serif', 'grotesk', 'wide'] as const;
export const IDEA_COUNT = 3;

export type Page = (typeof PAGES)[number];
export type Font = (typeof FONTS)[number];

// Which of the three ideas each page shows, counted from 1, and the font.
export type Look = Record<Page, number> & { font: Font };

// What the site opens with: the strongest idea of each page.
export const FIRST_LOOK: Look = { home: 1, experience: 2, projects: 3, scratchpad: 1, font: 'cover' };

function readIdea(query: URLSearchParams, page: Page) {
  const idea = Number(query.get(page));
  if (Number.isInteger(idea) && idea >= 1 && idea <= IDEA_COUNT) return idea;
  return FIRST_LOOK[page];
}

export function readLook(search: string): Look {
  const query = new URLSearchParams(search);
  return {
    home: readIdea(query, 'home'),
    experience: readIdea(query, 'experience'),
    projects: readIdea(query, 'projects'),
    scratchpad: readIdea(query, 'scratchpad'),
    font: FONTS.find((font) => font === query.get('font')) ?? FIRST_LOOK.font,
  };
}

export function writeLook(look: Look) {
  const query = new URLSearchParams({ font: look.font });
  for (const page of PAGES) query.set(page, String(look[page]));
  return `?${query}`;
}

export function readPage(hash: string): Page {
  const name = hash.replace('#', '');
  return PAGES.find((page) => page === name) ?? 'home';
}
