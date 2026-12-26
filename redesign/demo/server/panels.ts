import { json, refuse, type Ask, type Said } from './ask';
import { SERIES } from './books';
import { ROOT } from './places';

// Every page's panels, found once with Breader's panel model (make/panels.mts).
const ROUND = 22;
const SEATS = { used: 0, seats: 4 };

type Pages = Record<string, unknown>;
let file: Promise<Record<string, Pages>> | null = null;
const chapters = () => (file ??= fetch(`${ROOT}/manga/panels.json`).then((answer) => answer.json()));

export async function panelsAnswer({ path }: Ask): Promise<Said> {
  switch (path) {
    case '/v1/panels':
      return json({ allowed: true, round: ROUND, ...SEATS });
    case '/v1/panels/rater':
      return json({ rater: false });
    case '/v1/panels/seat':
      return json({ seated: true, ...SEATS, used: 1 });
    case '/v1/panels/seat/leave':
      return json({ seated: false, ...SEATS });
  }
  const asked = path.match(/^\/v1\/panels\/(.+):(\d+)\/(kept|\d+)$/);
  if (!asked || asked[1] !== SERIES) return undefined;
  const pages = (await chapters())[asked[2]] ?? {};
  if (asked[3] === 'kept') return json({ pages });
  const page = pages[asked[3]];
  if (page) return json(page);
  return refuse(404, 'not_found', 'That page isn’t here.');
}
