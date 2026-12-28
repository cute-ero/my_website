import { lay, under } from './pieces';
import type { Project } from './pieces';

const WINDOW = lay('ink1', 4, 24, 112, 62, 4);

export const DODO: Project = {
  id: 'dodo',
  name: 'Dodo',
  detail: 'A Mojo web framework',
  status: '0.0.1',
  stack: ['Mojo'],
  links: [
    { name: 'Code', href: 'https://github.com/dodo-mojo/dodo' },
    { name: 'Package', href: 'https://github.com/modular/modular-community/pull/447' },
  ],
  views: [
    {
      id: 'overview',
      name: 'Overview',
      facts: [
        'Server, typed app API and six database drivers in one package.',
        '0.0.1 was accepted into modular-community.',
      ],
      scene: {
        lays: [
          lay('red2', 46, 68, 6, 19, [0, 0, 3, 3]),
          lay('red3', 61, 68, 6, 19, [0, 0, 3, 3]),
          lay('ink3', 12, 30, 26, 14, [1, 14, 4, 13], 14),
          lay('ink4', 13, 43, 24, 13, [1, 13, 4, 12], -8),
          lay('red1', 74, 9, 27, 14, [2, 8, 2, 2]),
          lay('gold1', 91, 9, 16, 24, [3, 12, 12, 1]),
          lay('ink1', 26, 32, 58, 42, [26, 12, 23, 24]),
          lay('ink2', 58, 3, 26, 56, [13, 13, 8, 8]),
          lay('gold2', 36, 41, 30, 21, [2, 14, 14, 14]),
          lay('gold3', 71, 11, 6, 6),
        ],
      },
    },
    {
      id: 'first-app',
      name: 'First App',
      facts: ['A handler is a plain function. The struct it returns goes out as JSON.'],
      // The dodo looks over the top of the window.
      scene: {
        lays: [
          lay('red1', 90, 6, 14, 12, [2, 6, 2, 2]),
          lay('gold1', 98, 6, 12, 18, [2, 9, 9, 1]),
          lay('ink2', 74, 1, 24, 40, 12),
          lay('gold3', 85.5, 9, 5.4, 5.4),
          ...under(WINDOW, 'red2', 'red3', 'gold2', 'ink3', 'ink4'),
          WINDOW,
        ],
        code: `struct UserPath(PathParams):
    var id: Int

def get_user(req: Request, path: UserPath, db: Db) raises -> User:
    return db.pg.query(
        "select id, name from users where id = $1", path.id
    ).one[User]()

def main() raises:
    var app = App(state=Db(Postgres(DATABASE_URL)))
    app.get["/users/{id}"](get_user, blocking=True)
    app.serve(port=8080)`,
      },
    },
    {
      id: 'databases',
      name: 'Databases',
      facts: [
        'Five drivers in pure Mojo, and SQLite through FFI.',
        'Three of them also speak to a second database.',
      ],
      scene: {
        lays: [
          lay('red1', 0, 24, 30, 42, 9),
          lay('ink1', 44, 1, 36, 12),
          lay('ink2', 44, 16.2, 36, 12),
          lay('ink3', 44, 31.4, 36, 12),
          lay('red2', 44, 46.6, 36, 12),
          lay('red3', 44, 61.8, 36, 12),
          lay('ink4', 44, 77, 36, 12),
          lay('gold1', 82, 1, 32, 12),
          lay('gold2', 82, 16.2, 32, 12),
          lay('gold3', 82, 31.4, 32, 12),
        ],
        names: {
          red1: ['dodo.db'],
          ink1: ['PostgreSQL'],
          ink2: ['MySQL'],
          ink3: ['Redis'],
          red2: ['MongoDB'],
          red3: ['ClickHouse'],
          ink4: ['SQLite'],
          gold1: ['CockroachDB'],
          gold2: ['MariaDB'],
          gold3: ['Valkey'],
        },
        lines: [
          { path: 'M30 45 H37 V7 H44' },
          { path: 'M37 22.2 H44' },
          { path: 'M37 37.4 H44' },
          { path: 'M37 45 V52.6 H44' },
          { path: 'M37 52.6 V67.8 H44' },
          { path: 'M37 67.8 V83 H44' },
        ],
      },
    },
    {
      id: 'system-design',
      name: 'System Design',
      facts: [
        'One process, one language. One event loop per core, with nothing shared on the hot path.',
        'AI, GPU work and computer vision come next. Benchmarks too.',
      ],
      scene: {
        lays: [
          lay('ink1', 0, 5, 24, 17),
          lay('red1', 32, 5, 24, 17),
          lay('red2', 64, 5, 24, 17),
          lay('red3', 96, 5, 24, 17),
          lay('ink3', 32, 36, 24, 17),
          lay('ink4', 64, 36, 24, 17),
          lay('ink2', 96, 36, 24, 17),
          lay('gold1', 32, 68, 24, 17),
          lay('gold2', 64, 68, 24, 17),
          lay('gold3', 96, 68, 24, 17),
        ],
        names: {
          ink1: ['Requests'],
          red1: ['Event loop', 'one per core'],
          red2: ['HTTP', '1.1, 2, TLS, WS'],
          red3: ['App API', 'typed'],
          ink2: ['Your code', 'plain functions'],
          ink4: ['Pool', 'blocking work'],
          ink3: ['Databases', 'six drivers'],
          gold1: ['AI', 'next'],
          gold2: ['GPU', 'next'],
          gold3: ['Vision', 'next'],
        },
        planned: ['gold1', 'gold2', 'gold3'],
        lines: [
          { path: 'M24 13.5 H32' },
          { path: 'M56 13.5 H64' },
          { path: 'M88 13.5 H96' },
          { path: 'M108 22 V36' },
          { path: 'M96 44.5 H88' },
          { path: 'M64 44.5 H56' },
          { path: 'M108 53 V68', dashed: true },
          { path: 'M108 60.5 H76 V68', dashed: true },
          { path: 'M76 60.5 H44 V68', dashed: true },
        ],
      },
    },
  ],
};
