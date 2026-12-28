import { lay, under } from './pieces';
import type { Project } from './pieces';

const SHOP = lay('ink1', 0, 19, 92, 59, 4);
const WINDOW = lay('ink1', 2, 15, 116, 74, 4);

export const PARIBELLE: Project = {
  id: 'paribelle',
  name: 'PariBelle',
  detail: "The store for my family's fashion business",
  status: 'Live since July',
  stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Razorpay'],
  links: [
    { name: 'paribelle.in', href: 'https://paribelle.in' },
    { name: 'Store', href: 'https://github.com/cute-ero/paribelle-web' },
    { name: 'Backend', href: 'https://github.com/cute-ero/paribelle-backend' },
  ],
  views: [
    {
      id: 'overview',
      name: 'Overview',
      facts: [
        'Taking real orders since July 2026.',
        'Anil Joshi wrote the first version. I have been building it with him since August.',
      ],
      // A girl in a kurta.
      scene: {
        lays: [
          lay('ink3', 49, 66, 9, 22, [0, 0, 4, 4]),
          lay('ink4', 62, 66, 9, 22, [0, 0, 4, 4]),
          lay('ink1', 50.5, 5, 19, 19, 9.5),
          lay('ink2', 63, 1, 11, 11, 5.5),
          lay('red3', 27, 23, 66, 12, 6),
          lay('red1', 35, 36, 50, 38, [25, 25, 3, 3]),
          lay('red2', 45, 23, 30, 30, [6, 6, 2, 2]),
          lay('gold1', 35, 64, 50, 5, 0),
          lay('gold2', 58, 23, 4, 18, [0, 0, 2, 2]),
          lay('gold3', 45, 45, 30, 4, 0),
        ],
      },
    },
    {
      id: 'storefront',
      name: 'Storefront',
      facts: ['Payments, stock, GST invoices, exchanges and order updates, all built for real orders.'],
      scene: {
        lays: [
          lay('red1', 60, 6, 60, 78, 6),
          lay('gold1', 6, 48, 40, 40, 20),
          ...under(SHOP, 'red2', 'red3', 'gold2', 'gold3', 'ink3', 'ink4'),
          SHOP,
          lay('ink2', 86, 17, 31.8, 65.6, 6),
        ],
        screens: [
          {
            x: 2,
            y: 21,
            wide: 88,
            tall: 55,
            corner: 2.6,
            src: '/media/paribelle-scroll.mp4',
            poster: '/media/paribelle-scroll-poster.webp',
            alt: 'Scrolling through the paribelle.in home page',
          },
          {
            x: 87.5,
            y: 18.5,
            wide: 28.8,
            tall: 62.6,
            corner: 4.8,
            src: '/media/paribelle-phone.webp',
            alt: 'paribelle.in on a phone',
          },
        ],
      },
    },
    {
      id: 'catalogue',
      name: 'Catalogue',
      facts: ['Made in Jaipur, mostly kurtis and co-ord sets.', 'Find Your Pick asks who it is for, then picks from stock.'],
      // The girl looks over the top of the window.
      scene: {
        lays: [
          lay('ink2', 24, 0, 11, 11, 5.5),
          lay('ink3', 11, 2, 21, 21, 10.5),
          lay('gold1', 88, 5, 26, 26, 13),
          ...under(WINDOW, 'red1', 'red2', 'red3', 'gold2', 'gold3', 'ink4'),
          WINDOW,
        ],
        screens: [
          {
            x: 4,
            y: 17,
            wide: 112,
            tall: 70,
            corner: 2.6,
            src: '/media/paribelle-kurtis.webp',
            alt: 'The kurtis page of paribelle.in',
          },
        ],
      },
    },
    {
      id: 'system-design',
      name: 'System Design',
      facts: [
        'My own server answers first. If it is away, the cloud takes over.',
        'The two databases copy each other every second, both ways.',
      ],
      scene: {
        lays: [
          lay('gold1', 0, 37, 17, 16),
          lay('red1', 25, 37, 20, 16),
          lay('red2', 46, 12, 22, 17),
          lay('ink1', 76, 3, 18, 14),
          lay('ink2', 76, 24, 18, 14),
          lay('ink3', 102, 8, 18, 25),
          lay('red3', 102, 39, 18, 12),
          lay('gold2', 76, 52, 18, 14),
          lay('gold3', 76, 73, 18, 14),
          lay('ink4', 102, 57, 18, 25),
        ],
        names: {
          gold1: ['Shopper'],
          red1: ['Worker', 'Cloudflare'],
          red2: ['Home server', 'answers first'],
          ink1: ['Store', 'Next.js'],
          ink2: ['API', 'NestJS'],
          ink3: ['Postgres'],
          red3: ['Sync'],
          gold2: ['Vercel', 'store'],
          gold3: ['Render', 'API'],
          ink4: ['Supabase'],
        },
        lines: [
          { path: 'M17 45 H25' },
          { path: 'M35 37 V20.5 H46' },
          { path: 'M68 20.5 H72 V10 H76' },
          { path: 'M72 20.5 V31 H76' },
          { path: 'M94 10 H98 V20.5 H102' },
          { path: 'M94 31 H98 V20.5 H102' },
          { path: 'M111 39 V33' },
          { path: 'M111 51 V57' },
          { path: 'M35 53 V59 H76', dashed: true },
          { path: 'M35 59 V80 H76', dashed: true },
          { path: 'M94 59 H98 V69.5 H102', dashed: true },
          { path: 'M94 80 H98 V69.5 H102', dashed: true },
        ],
      },
    },
  ],
};
