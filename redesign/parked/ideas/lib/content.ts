// Real facts only, taken from the live site (frontend/src/content/site.ts and projects.ts).
const SITE = 'https://anubhav-qt.dev';

export const NAME = 'Anubhav Joshi';
export const ROLE = 'Software Engineer';
export const PLACE = 'Jaipur, India';

export const LINKS = [
  { name: 'Email', href: 'mailto:magicalfizz@gmail.com' },
  { name: 'GitHub', href: 'https://github.com/cute-ero' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/anubhav-qt' },
  { name: 'Resume', href: `${SITE}/SWE_Resume.pdf` },
];

// Months are counted from January 2022, so bars and dots can be placed by subtraction.
// `to` is the last month worked. No `to` means it is still going.
export interface Job {
  id: 'pde' | 'freelance' | 'anthology' | 'anchorate' | 'blinkadz';
  company: string;
  role: string;
  period: string;
  from: number;
  to?: number;
  line: string;
  facts: string[];
}

export function month(year: number, oneToTwelve: number) {
  return (year - 2022) * 12 + oneToTwelve - 1;
}

export const NOW = month(2026, 12);

export const JOBS: Job[] = [
  {
    id: 'pde',
    company: 'Precision Design & Engineering',
    role: 'Generative AI Engineer Trainee',
    period: 'Sep 2026 to now',
    from: month(2026, 9),
    line: 'An AI agent platform and production services for engineering drawings.',
    facts: [
      'I built the in-house agent platform. Cost and response time fell by more than half.',
      'A checker reads factory machine files and flags a hole more than 0.8 mm off.',
      'Welga, my vision algorithm, splits drawings into parts with no trained model.',
    ],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Software Engineer',
    period: 'Sep 2026 to now',
    from: month(2026, 9),
    line: 'Paid mobile and web projects, all done solo.',
    facts: [
      'Pixel to Paint, a storefront for a wall art brand. The web app is built.',
      'Food Hunter turns restaurant bills into verified bestsellers. Delivered and live.',
    ],
  },
  {
    id: 'anthology',
    company: 'Anthology',
    role: 'ML Engineer',
    period: 'Oct to Nov 2026',
    from: month(2026, 10),
    to: month(2026, 11),
    line: 'Faster GPU inference, remote with a team in San Francisco.',
    facts: [
      'I made a text-to-speech model run 1.44 to 1.50 times faster on H100 GPUs.',
      'No failures across 3,264 requests.',
    ],
  },
  {
    id: 'anchorate',
    company: 'Anchorate',
    role: 'Co-Founder & CTO',
    period: 'Jan to Oct 2026',
    from: month(2026, 1),
    to: month(2026, 10),
    line: 'Ten months, a team of 7, and a control layer for AI agents.',
    facts: [
      'Cofounded with my friend Vasu. I designed the platform end to end.',
      'I built a 124M-parameter risk classifier. It reads a 100k-token history in about 195 ms.',
      "Accepted into Anthropic's Claude Partner Program and NVIDIA Inception.",
    ],
  },
  {
    id: 'blinkadz',
    company: 'BlinkAdz',
    role: 'Software Engineering Intern',
    period: 'Feb to Apr 2025',
    from: month(2025, 2),
    to: month(2025, 4),
    line: 'My first internship, sitting next to the CEO in an open office.',
    facts: [
      "I connected LinkedIn's ad tools, which cut manual ad creation time by 95%.",
      'Then a video ad pipeline on a kit that had only just been released.',
    ],
  },
];

export const SCHOOL = {
  id: 'school',
  company: 'Manipal University Jaipur',
  role: 'B.Tech, Computer Science',
  period: 'Aug 2022 to Jul 2026',
  from: month(2022, 8),
  to: month(2026, 7),
  line: 'AI and ML. 9.28 out of 10.',
  facts: ["Dean's List and Student Excellence Award, all 8 semesters."],
} as const;

export type ProjectId =
  | 'breader'
  | 'jello'
  | 'dodo'
  | 'paribelle'
  | 'spoin'
  | 'anchor8'
  | 'trippinator'
  | 'notch-clipboard';

export interface Project {
  id: ProjectId;
  name: string;
  detail: string;
  facts: string[];
  stack: string[];
  // The first link is the main one.
  links: { name: string; href: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: 'breader',
    name: 'Breader',
    detail: 'An immersive e-reader',
    facts: ['10,000 readers since September 2026.', 'Books, manga and audiobooks. Free and open source.'],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'WebAssembly'],
    links: [
      { name: 'breader.site', href: 'https://breader.site' },
      { name: 'Code', href: 'https://github.com/cute-ero/breader' },
    ],
  },
  {
    id: 'jello',
    name: 'Jello',
    detail: 'A music studio for my keyboard',
    facts: ['Synths, piano, drums and guitar.', 'One AI agent helps compose, edit and practice.'],
    stack: ['Rust', 'C++', 'Svelte', 'Tauri'],
    links: [{ name: 'Code', href: 'https://github.com/cute-ero/jello' }],
  },
  {
    id: 'dodo',
    name: 'Dodo',
    detail: 'A Mojo web framework',
    facts: ['Server, typed app API and six database drivers in one package.', '0.0.1 is in modular-community.'],
    stack: ['Mojo'],
    links: [{ name: 'Code', href: 'https://github.com/dodo-mojo/dodo' }],
  },
  {
    id: 'paribelle',
    name: 'PariBelle',
    detail: "Software for my family's fashion business",
    facts: ['The store has taken real orders since July 2026.', 'We use its order app every day.'],
    stack: ['Next.js', 'NestJS', 'PostgreSQL'],
    links: [
      { name: 'paribelle.in', href: 'https://paribelle.in' },
      { name: 'Code', href: 'https://github.com/cute-ero/paribelle-web' },
    ],
  },
  {
    id: 'spoin',
    name: 'Spoin',
    detail: 'For the curious',
    facts: ['A feed of bite-sized cards for topics you want to learn.', 'Paused for now.'],
    stack: ['FastAPI', 'PostgreSQL', 'Next.js'],
    links: [{ name: 'More', href: `${SITE}/projects` }],
  },
  {
    id: 'anchor8',
    name: 'Anchor8',
    detail: 'A control layer for autonomous AI agents',
    facts: ['It checks every tool call: safe, dangerous or review.'],
    stack: ['Rust', 'Python', 'TypeScript'],
    links: [{ name: 'More', href: `${SITE}/projects` }],
  },
  {
    id: 'trippinator',
    name: 'Trippinator',
    detail: 'A real-time audio visualizer',
    facts: ['It turns whatever is playing into a live scene.', 'About 178 frames a second.'],
    stack: ['Rust', 'wgpu'],
    links: [{ name: 'Code', href: 'https://github.com/cute-ero/trippinator' }],
  },
  {
    id: 'notch-clipboard',
    name: 'Notch Clipboard',
    detail: 'Clipboard history in the notch',
    facts: ['Hover the notch and your recent copies drop down.', 'Nothing leaves your Mac.'],
    stack: ['Swift', 'SwiftUI'],
    links: [
      { name: 'Guide', href: `${SITE}/notch-clipboard` },
      { name: 'Code', href: 'https://github.com/cute-ero/notch-clipboard' },
    ],
  },
];
