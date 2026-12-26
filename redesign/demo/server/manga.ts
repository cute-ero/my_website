import manga from '../manga.json';
import { json, type Ask, type Said } from './ask';
import { COVER, SERIES } from './books';
import { ROOT } from './places';

// The manga API, for the one series there is. A page is a file, and everything else is JSON.
const COVER_PATH = `/v1/manga/source/${SERIES}/cover`;
const CHAPTER_PATH = `/v1/manga/source/chapter/${SERIES}:`;

const card = {
  id: SERIES,
  title: manga.title,
  cover: COVER_PATH,
  status: 'completed',
  readIn: 'en',
  adult: false,
  side: false,
  kind: 'manga',
};

const series = {
  ...card,
  source: manga.source,
  authors: [manga.author],
  description: manga.about,
  genres: ['Drama', 'Medical'],
  link: manga.link,
};

const found = { kind: 'source', source: manga.source, card, keys: [], stems: [], people: [], edition: null };

const chapters = {
  lang: 'en',
  chapters: manga.chapters.map((chapter, i) => ({
    id: `${SERIES}:${i + 1}`,
    chapter: String(i + 1),
    volume: '1',
    title: chapter.title,
    pages: chapter.pages,
    external: null,
    groups: [{ id: 'author', name: manga.author }],
    at: Date.parse(manga.issued),
  })),
};

const copies = {
  chapters: manga.chapters.length,
  copies: [{ group: null, chapters: manga.chapters.length, width: manga.width, height: manga.height }],
};

// "2" is how many pages chapter 2 has, and "2/7" is its eighth page.
function chapterAnswer(asked: string): Said {
  const [chapter, page] = asked.split('/');
  if (page !== undefined) return { file: `${ROOT}/manga/${chapter}/${page}.avif` };
  return json({ pages: manga.chapters[Number(chapter) - 1].pages });
}

export function mangaAnswer({ path }: Ask): Said {
  if (path.startsWith(CHAPTER_PATH)) return chapterAnswer(path.slice(CHAPTER_PATH.length));
  switch (path) {
    case COVER_PATH:
      return { file: COVER };
    case `/v1/manga/source/${SERIES}`:
      return json(series);
    case `/v1/manga/source/${SERIES}/chapters`:
      return json(chapters);
    case `/v1/manga/source/${SERIES}/copies`:
      return json(copies);
    case `/v1/manga/source/${SERIES}/places`:
      return json({ saved: null });
    case '/v1/manga':
      return json({ on: false });
    case '/v1/manga/down':
      return json({ places: [] });
    case '/v1/manga/saved':
      return json({ items: [{ found: [found] }], exact: false, more: false });
    case '/v1/manga/saved/names':
      return json({ items: [{ id: SERIES, title: manga.title }] });
    case '/v1/manga/anilist':
      return json({ items: [], next: null });
    case '/v1/manga/anilist/find':
      return json({ about: null });
    case '/v1/manga/anilist/found':
      return json({ found: {} });
    case '/v1/manga/anilist/mal':
      return json({ cards: {} });
  }
  return undefined;
}
