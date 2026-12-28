import { lay, under } from './pieces';
import type { Project } from './pieces';

const WINDOW = lay('ink1', 2, 15, 116, 74, 4);

export const POM: Project = {
  id: 'pom',
  name: 'POM',
  detail: 'The app that runs the shop',
  status: 'Used every day',
  stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle'],
  links: [{ name: 'Code', href: 'https://github.com/cute-ero/pom' }],
  views: [
    {
      id: 'overview',
      name: 'Overview',
      facts: [
        'Orders, returns and profit from five marketplaces in one place.',
        'It replaced a subscription of INR 42,000 a year.',
      ],
      // A parcel, taped and labelled.
      scene: {
        lays: [
          lay('gold1', 16, 24, 88, 62, [2, 2, 7, 7]),
          lay('gold2', 9, 8, 50, 18, [5, 1, 1, 2]),
          lay('gold3', 61, 8, 50, 18, [1, 5, 2, 1]),
          lay('red1', 51, 8, 18, 42, [0, 0, 3, 3]),
          lay('ink1', 25, 56, 40, 22, 3),
          lay('red2', 31, 62, 26, 3.4, 1.7),
          lay('red3', 31, 69, 16, 3.4, 1.7),
          lay('ink2', 76, 56, 4, 22, 0.6),
          lay('ink3', 83, 56, 2.4, 22, 0.6),
          lay('ink4', 88.5, 56, 6, 22, 0.6),
        ],
      },
    },
    {
      id: 'orders',
      name: 'Orders',
      facts: ['What to pack, what is late and what each order earned.', 'The orders in this picture are made up.'],
      scene: {
        lays: [
          lay('gold1', 20, 1, 38, 30, [4, 1, 0, 0]),
          lay('gold2', 62, 1, 38, 30, [1, 4, 0, 0]),
          lay('red1', 53, 1, 14, 30, 0),
          ...under(WINDOW, 'red2', 'red3', 'gold3', 'ink2', 'ink3', 'ink4'),
          WINDOW,
        ],
        screens: [
          {
            x: 4,
            y: 17,
            wide: 112,
            tall: 70,
            corner: 2.6,
            src: '/media/pom-orders.webp',
            alt: 'The orders screen of POM with demo orders',
          },
        ],
      },
    },
    {
      id: 'harness',
      name: 'AI Harness',
      facts: [
        'Seelie is the agent inside POM. It runs the shop, shoots the photos and cuts the reels.',
        'Posts, ad spend and photoshoots always ask first.',
      ],
      scene: {
        lays: [
          lay('ink1', 0, 22, 22, 15),
          lay('ink2', 0, 51, 22, 15),
          lay('red1', 32, 29, 24, 30),
          lay('red2', 32, 2, 24, 16),
          lay('red3', 32, 71, 24, 16),
          lay('gold1', 66, 29, 22, 30),
          lay('gold3', 66, 2, 22, 16),
          lay('gold2', 66, 71, 22, 16),
          lay('ink3', 98, 36, 22, 16),
          lay('ink4', 98, 71, 22, 16),
        ],
        names: {
          ink1: ['You', 'chat or voice'],
          ink2: ['Routines', 'on a schedule'],
          red1: ['Seelie', 'the loop'],
          red2: ['Models', 'GPT or Gemini'],
          red3: ['Helpers', 'up to 8 at once'],
          gold1: ['63 tools'],
          gold3: ['Memory', 'in every chat'],
          gold2: ['Asks you', 'before it acts'],
          ink3: ['The shop', 'orders, stock'],
          ink4: ['Instagram', 'posts and ads'],
        },
        lines: [
          { path: 'M22 29.5 H27 V44 H32' },
          { path: 'M22 58.5 H27 V44 H32' },
          { path: 'M44 29 V18', bothWays: true },
          { path: 'M44 59 V71', bothWays: true },
          { path: 'M56 44 H66', bothWays: true },
          { path: 'M77 29 V18', bothWays: true },
          { path: 'M77 59 V71' },
          { path: 'M88 44 H98' },
          { path: 'M88 79 H98' },
        ],
      },
    },
    {
      id: 'system-design',
      name: 'System Design',
      facts: [
        'Five channels come in, and no order is ever counted twice.',
        'It works out the real profit of every single order.',
      ],
      scene: {
        lays: [
          lay('gold1', 0, 5, 28, 16),
          lay('gold2', 0, 36, 28, 16),
          lay('gold3', 0, 67, 28, 20),
          lay('red3', 36, 36, 21, 16),
          lay('ink1', 66, 69, 22, 16),
          lay('red1', 66, 29, 22, 30),
          lay('red2', 66, 3, 22, 16),
          lay('ink2', 98, 5, 22, 16),
          lay('ink3', 98, 36, 22, 16),
          lay('ink4', 98, 67, 22, 16),
        ],
        names: {
          gold1: ['Amazon', 'live, by API'],
          gold2: ['paribelle.in', 'the store'],
          gold3: ['Seller portals', 'Flipkart, Meesho, JioMart'],
          red3: ['Sync', 'safe to rerun'],
          ink1: ['Postgres'],
          red1: ['POM', 'Next.js'],
          red2: ['Seelie', 'the agent'],
          ink2: ['Orders', 'pack and scan'],
          ink3: ['Returns', 'check in'],
          ink4: ['Finance', 'profit'],
        },
        lines: [
          { path: 'M28 13 H33 V44 H36' },
          { path: 'M28 44 H36' },
          { path: 'M28 77 H33 V44 H36' },
          { path: 'M57 44 H61.5 V77 H66' },
          { path: 'M77 69 V59', bothWays: true },
          { path: 'M77 19 V29' },
          { path: 'M88 44 H98' },
          { path: 'M93 44 V13 H98' },
          { path: 'M93 44 V75 H98' },
        ],
      },
    },
  ],
};
