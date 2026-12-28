import { lay, under } from './pieces';
import type { Project } from './pieces';

const PHONE = lay('ink1', 64, 2, 41.8, 86, 7);
const PAGE = lay('ink1', 31, 0, 58, 90, 2);

export const BREADER: Project = {
  id: 'breader',
  name: 'Breader',
  detail: 'An immersive e-reader',
  status: '10,000 readers',
  stack: ['React', 'TypeScript', 'PostgreSQL', 'WebAssembly'],
  links: [
    { name: 'breader.site', href: 'https://breader.site' },
    { name: 'Code', href: 'https://github.com/cute-ero/breader' },
  ],
  views: [
    {
      id: 'overview',
      name: 'Overview',
      facts: ['10,000 readers since September 2026.', 'Books, manga and audiobooks. Free and open source.'],
      // An open book. One word is lit, the way Breader lights up what you read.
      scene: {
        lays: [
          lay('red1', 7, 18, 53, 62, [4, 16, 0, 5]),
          lay('red2', 60, 18, 53, 62, [16, 4, 5, 0]),
          lay('gold3', 12, 71.5, 96, 3.5, 1.7),
          lay('gold1', 12, 12, 47, 56, [2, 20, 1, 2]),
          lay('gold2', 61, 12, 47, 56, [20, 2, 2, 1]),
          lay('ink1', 21, 29, 25, 6),
          lay('ink2', 21, 42, 30, 6),
          lay('ink3', 74, 29, 25, 6),
          lay('ink4', 69, 42, 12, 6),
          lay('red3', 85, 42, 14, 6),
        ],
      },
    },
    {
      id: 'reading',
      name: 'Reading',
      facts: [
        'Immersive dims the page and lights up the words at your pace.',
        'Every book fills up with its own colour as you read it.',
      ],
      scene: {
        lays: [
          lay('red1', 4, 24, 112, 42, 6),
          lay('gold1', 2, 40, 44, 44, 22),
          ...under(PHONE, 'red2', 'red3', 'gold2', 'gold3', 'ink3', 'ink4'),
          lay('ink2', 18, 6, 37.9, 78, 6.5),
          PHONE,
        ],
        screens: [
          {
            x: 19.8,
            y: 7.8,
            wide: 34.3,
            tall: 74.4,
            corner: 5,
            src: '/media/breader-library.webp',
            alt: 'The Breader library on a phone, with books filled with color',
          },
          {
            x: 66,
            y: 4,
            wide: 37.8,
            tall: 82,
            corner: 5.4,
            src: '/media/breader-immersive.mp4',
            poster: '/media/breader-immersive-poster.webp',
            alt: 'Breader reading a page aloud and lighting up each word',
          },
        ],
      },
    },
    {
      id: 'panels',
      name: 'Manga Panels',
      facts: [
        'A YOLO11 pose model I trained on 771 hand-labelled pages finds each panel and its four corners.',
        'It runs right on your device, so you can read manga panel by panel.',
      ],
      // A manga page, with a dot on every corner the model finds.
      scene: {
        lays: [
          PAGE,
          lay('red1', 35, 4, 50, 25, 0.6),
          lay('gold1', 62, 32, 23, 27, 0.6),
          lay('gold2', 35, 32, 24, 12, 0.6),
          lay('red2', 35, 47, 24, 12, 0.6),
          lay('gold3', 53, 62, 32, 24, 0.6),
          lay('red3', 35, 62, 15, 24, 0.6),
          lay('ink2', 52, 10, 16, 19, [8, 8, 0, 0]),
          lay('ink3', 67, 40, 13, 19, [6.5, 6.5, 0, 0]),
          lay('ink4', 60, 67, 11, 11, 5.5),
        ],
        corners: ['red1', 'gold1', 'gold2', 'red2', 'gold3', 'red3'],
      },
    },
    {
      id: 'voices',
      name: 'AI Pipeline',
      facts: [
        'Nemotron reads the book first. Phonon then reads it to you, with a voice for each character.',
        'Five languages, right in your browser.',
      ],
      scene: {
        lays: [
          lay('ink1', 0, 36, 21, 15),
          lay('red1', 31, 34, 24, 19),
          lay('red2', 31, 66, 24, 14),
          lay('gold1', 65, 3, 24, 14),
          lay('gold2', 65, 26, 24, 14),
          lay('gold3', 65, 49, 24, 14),
          lay('ink4', 65, 72, 24, 14),
          lay('red3', 98, 3, 22, 14),
          lay('ink2', 98, 32, 22, 14),
          lay('ink3', 98, 61, 22, 14),
        ],
        names: {
          ink1: ['Your book'],
          red1: ['Nemotron', 'reads the story'],
          red2: ['Codex', 'the backup'],
          gold1: ['Cast', 'who says what'],
          gold2: ['Music', 'for each scene'],
          gold3: ['Revisit', 'no spoilers'],
          ink4: ['Shelves', 'genre, series'],
          red3: ['Phonon', 'speaks'],
          ink2: ['You', 'any device'],
          ink3: ['Audiobook', 'MP3 chapters'],
        },
        lines: [
          { path: 'M21 43.5 H31' },
          { path: 'M43 66 V53', dashed: true },
          { path: 'M55 43.5 H60 V10 H65' },
          { path: 'M60 33 H65' },
          { path: 'M60 43.5 V56 H65' },
          { path: 'M60 56 V79 H65' },
          { path: 'M89 10 H98' },
          { path: 'M109 17 V32' },
          { path: 'M109 46 V61' },
        ],
      },
    },
    {
      id: 'system-design',
      name: 'System Design',
      facts: [
        'The app picks whichever server answers fastest. Mumbai is the one database that takes writes.',
        'If home goes quiet, a sleeping server wakes up. Hosting costs $0.',
      ],
      scene: {
        lays: [
          lay('ink1', 0, 20, 20, 40),
          lay('gold1', 30, 20, 24, 14),
          lay('gold2', 30, 46, 24, 14),
          lay('ink2', 30, 71, 24, 14),
          lay('red1', 64, 18, 24, 18),
          lay('red2', 64, 45, 24, 14),
          lay('red3', 64, 66, 24, 13),
          lay('gold3', 98, 1, 22, 11),
          lay('ink3', 98, 20, 22, 59),
          lay('ink4', 64, 83, 24, 7, 2),
        ],
        names: {
          ink1: ['Readers', '10,000 worldwide'],
          gold1: ['Edge cache', 'Cloudflare'],
          gold2: ['breader.site', 'the app'],
          ink2: ['Watcher', 'AWS'],
          red1: ['Home server', 'India'],
          red2: ['GCP', 'Oregon'],
          red3: ['Azure', 'asleep, Singapore'],
          gold3: ['Manga sites'],
          ink3: ['Supabase', 'Mumbai, the only writer'],
          ink4: ['Modal voices'],
        },
        lines: [
          { path: 'M20 27 H30' },
          { path: 'M20 53 H30' },
          { path: 'M54 27 H64' },
          { path: 'M54 53 H64' },
          { path: 'M59 53 V31 H64' },
          { path: 'M76 18 V6.5 H98' },
          { path: 'M88 27 H98', bothWays: true },
          { path: 'M88 52 H98', bothWays: true },
          { path: 'M88 72.5 H98' },
          { path: 'M54 78 H59 V72.5 H64', dashed: true },
          { path: 'M76 79 V83', dashed: true },
        ],
      },
    },
  ],
};
