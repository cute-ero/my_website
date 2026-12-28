import { lay, under } from './pieces';
import type { Project } from './pieces';

const DECK = lay('red1', 8, 0, 104, 66, 7);
const DISC = lay('ink1', 16, 4, 58, 58, 29);
const WINDOW = lay('ink1', 4, 8, 112, 72.1, 4);

export const JELLO: Project = {
  id: 'jello',
  name: 'Jello',
  detail: 'A music studio for my keyboard',
  status: 'v1.0.0',
  stack: ['Rust', 'C++', 'Svelte', 'Tauri'],
  links: [{ name: 'Code', href: 'https://github.com/cute-ero/jello' }],
  views: [
    {
      id: 'overview',
      name: 'Overview',
      facts: ['Synths, piano, drums and guitar.', 'One AI agent helps compose, edit and practice.'],
      // Six keys and four black ones.
      scene: {
        lays: [
          lay('gold1', 7, 14, 16.5, 62, [3, 3, 7, 7]),
          lay('red1', 24.9, 14, 16.5, 62, [3, 3, 7, 7]),
          lay('gold2', 42.8, 14, 16.5, 62, [3, 3, 7, 7]),
          lay('red2', 60.7, 14, 16.5, 62, [3, 3, 7, 7]),
          lay('gold3', 78.6, 14, 16.5, 62, [3, 3, 7, 7]),
          lay('red3', 96.5, 14, 16.5, 62, [3, 3, 7, 7]),
          lay('ink1', 18.2, 14, 12, 36, [2, 2, 5, 5]),
          lay('ink2', 36.1, 14, 12, 36, [2, 2, 5, 5]),
          lay('ink3', 54, 14, 12, 36, [2, 2, 5, 5]),
          lay('ink4', 89.8, 14, 12, 36, [2, 2, 5, 5]),
        ],
      },
    },
    {
      id: 'song',
      name: 'My Song',
      facts: ['jellybean, the first song made fully in Jello.', 'Every sound in it comes from a studio I wrote myself.'],
      // A record player. The arm goes down when the song starts.
      scene: {
        lays: [
          DECK,
          ...under(DECK, 'red2'),
          DISC,
          lay('gold1', 34, 22, 22, 22, 11),
          lay('red3', 42.5, 30.5, 5, 5, 2.5),
          lay('gold2', 92, 14, 3.5, 40, 1.75),
          lay('gold3', 87.7, 8, 12, 12, 6),
          lay('ink4', 91.2, 11.5, 5, 5, 2.5),
          lay('ink2', 84, 54, 7, 7, 3.5),
          lay('ink3', 96, 54, 7, 7, 3.5),
        ],
        playing: [
          DECK,
          ...under(DECK, 'red2'),
          DISC,
          lay('gold1', 34, 22, 22, 22, 11),
          lay('red3', 42.5, 30.5, 5, 5, 2.5),
          lay('gold2', 78.6, 11.6, 3.5, 40, 1.75, 41),
          lay('gold3', 87.7, 8, 12, 12, 6),
          lay('ink4', 91.2, 11.5, 5, 5, 2.5),
          lay('ink2', 84, 54, 7, 7, 3.5),
          lay('ink3', 96, 54, 7, 7, 3.5),
        ],
      },
    },
    {
      id: 'studio',
      name: 'The Studio',
      facts: ['I play it from my computer keyboard. Chords on the left hand, melody on the right.'],
      scene: {
        lays: [
          lay('gold1', 10, 0, 15, 30, [3, 3, 0, 0]),
          lay('red1', 27, 0, 15, 30, [3, 3, 0, 0]),
          lay('gold2', 44, 0, 15, 30, [3, 3, 0, 0]),
          lay('red2', 61, 0, 15, 30, [3, 3, 0, 0]),
          lay('gold3', 78, 0, 15, 30, [3, 3, 0, 0]),
          lay('red3', 95, 0, 15, 30, [3, 3, 0, 0]),
          ...under(WINDOW, 'ink2', 'ink3', 'ink4'),
          WINDOW,
        ],
        screens: [
          {
            x: 6,
            y: 10,
            wide: 108,
            tall: 67.7,
            corner: 2.6,
            src: '/media/jello-play.mp4',
            poster: '/media/jello-play-poster.webp',
            alt: 'Playing and looping notes in Jello from a computer keyboard',
          },
        ],
      },
    },
    {
      id: 'system-design',
      name: 'System Design',
      facts: [
        'The screen only draws. Rust keeps the song, C++ makes every sound.',
        'The agent changes the song through the same commands I use. I keep its take or drop it.',
      ],
      scene: {
        lays: [
          lay('gold1', 0, 36, 19, 16),
          lay('ink1', 27, 34, 20, 20),
          lay('red1', 55, 28, 21, 32),
          lay('ink2', 84, 34, 19, 20),
          lay('gold2', 102, 5, 18, 14),
          lay('gold3', 102, 71, 18, 14),
          lay('red2', 27, 5, 20, 14),
          lay('red3', 55, 5, 21, 14),
          lay('ink3', 55, 71, 21, 14),
          lay('ink4', 80, 71, 18, 14),
        ],
        names: {
          gold1: ['Keyboard'],
          ink1: ['Svelte', 'the screen'],
          red1: ['Rust', 'songs, tools'],
          ink2: ['C++', 'all sound'],
          gold2: ['Speakers'],
          gold3: ['WAV'],
          red2: ['Agent', 'one for all'],
          red3: ['23 tools', 'over MCP'],
          ink3: ['Song file', 'plain text'],
          ink4: ['Samples'],
        },
        lines: [
          { path: 'M19 44 H27' },
          { path: 'M47 44 H55' },
          { path: 'M76 44 H84' },
          { path: 'M47 12 H55' },
          { path: 'M65.5 19 V28' },
          { path: 'M65.5 60 V71', bothWays: true },
          { path: 'M89 71 V54' },
          { path: 'M103 44 H111 V19' },
          { path: 'M111 44 V71' },
        ],
      },
    },
  ],
};
