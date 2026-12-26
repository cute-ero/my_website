import { json, type Ask, type Said } from './ask';

// The parts of Breader the demo has nothing in: no shared libraries, sites or lists to connect.
export function restAnswer({ path }: Ask): Said {
  switch (path) {
    case '/v1/news/seen':
      return json({ first: false });
    case '/v1/trackers':
      return json({ links: [], clients: { anilist: null, mal: null, mangabaka: null }, asked: false, requested: [] });
    case '/v1/trackers/unsure':
      return json({ series: [] });
    case '/v1/extensions':
      return json({ core: [], off: [], approved: [], mine: [], asked: [], askedLangs: [] });
    case '/v1/extensions/store':
      return json({ items: [] });
    case '/v1/shared/public':
      return json({ public: false });
    case '/v1/shared/feed':
      return json({ libraries: [] });
    case '/v1/shared/asks':
      return json({ asks: [] });
    case '/v1/feedback/replies':
      return json({ replies: [] });
  }
  return undefined;
}
