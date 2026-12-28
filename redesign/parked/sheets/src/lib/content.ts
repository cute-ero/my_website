// Real facts only, word for word from the live site (frontend/src/content/site.ts on dev).
export const NAME = 'Anubhav Joshi';
export const ROLE = 'Software Engineer';
export const FOCUS = 'Applied AI, Backend & Distributed Systems';
export const PLACE = 'Jaipur, India';
export const ZONE = 'UTC+5:30';
export const OPEN_TO = 'Open to freelance and engineering roles';

export const LINKS = [
  { name: 'Email', href: 'mailto:magicalfizz@gmail.com' },
  { name: 'GitHub', href: 'https://github.com/cute-ero' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/anubhav-qt' },
  { name: 'Resume', href: 'https://anubhav-qt.dev/SWE_Resume.pdf' },
];

export interface Job {
  id: string;
  company: string;
  role: string;
  period: string;
  headline: string;
  facts: string[];
  // The one number worth remembering, and the sentence that says what it means.
  number: string;
  meaning: string;
  link?: { name: string; href: string };
}

// The first and the last month worked, counted from January 2025. `to` is missing while
// the job is still going.
export interface Span {
  from: number;
  to?: number;
}

export const MONTHS_SHOWN = 24;

const STORY = { name: 'The full story', href: '#scratchpad/writeups/my-professional-journey-till-now' };

export const JOBS: (Job & Span)[] = [
  {
    id: 'pde',
    company: 'Precision Design & Engineering',
    role: 'Generative AI Engineer Trainee',
    period: 'Sep 2026 to now',
    from: 20,
    number: '10x',
    meaning: 'faster to build new drawing features',
    headline: 'An AI agent platform, Welga and production services for engineering drawings, full-time and on-site.',
    facts: [
      'I built the in-house AI agent platform behind our engineering-drawing features. Parallel agents use tools to pull out parts, dimensions and tables.',
      'On our internal tasks it cut cost and response time by more than half, and made building new features about ten times faster.',
      'A CNC verification engine reads the factory machine files and checks holes, cuts and sizes against the drawing. It flags a hole more than 0.8 mm off or a cut angle more than 1 degree off.',
      "Welga, the computer vision algorithm I made, splits drawings into notes, legends, symbols and parts across scales, with no trained model. Drawing features old and new run it first. It's being prepared for patenting.",
      'Expert corrections to AI results become rules for later runs. That human-in-the-loop feedback pipeline is live for the team.',
      'I moved PDF and computer vision work into its own service with a memory-aware job scheduler. It stopped out-of-memory failures and cut the memory of one heavy step by 68%.',
      'A shared LLM gateway keeps per-model rate limits in Redis. They back off when a provider throttles and recover as quota comes back, and it streams from OpenAI and Anthropic.',
    ],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Software Engineer',
    period: 'Sep 2026 to now',
    from: 20,
    number: '2',
    meaning: 'paid projects, both done solo',
    headline: 'Paid mobile and web projects alongside PDE, both done solo.',
    facts: [
      'Pixel to Paint, a storefront for a wall-art brand. The web app is built, the API and admin are next.',
      'Food Hunter, previously Cafe Hopper, is about what people actually order. Scan a restaurant bill and it feeds the bestsellers and bill-verified reviews. Delivered and live.',
      'The mobile app uses React Native and Expo, with a FastAPI and PostgreSQL backend for authentication, bill processing, search and feeds. Hippo helps people find food around their taste.',
    ],
  },
  {
    id: 'anthology',
    company: 'Anthology',
    role: 'ML Engineer',
    period: 'Oct 2026 to Nov 2026',
    from: 21,
    to: 22,
    number: '1.5x',
    meaning: 'the starting speed, at best, on H100 GPUs',
    headline: 'GPU inference speedups and an RL task, freelance and remote, with a team in SF.',
    facts: [
      'Anthology is part of Polymath, which is backed by Y Combinator. I worked remotely with their team in San Francisco, alongside PDE.',
      'I made Kokoro-82M text-to-speech faster on H100 GPUs with batched synthesis, CUDA graphs and fused Triton kernels.',
      'The H100 reference runs were 1.44 to 1.50 times the starter speed, with no failures across 3,264 requests.',
      'I also designed an RL task that trains AI agents to speed up GPU inference, with an isolated grader that checks both correctness and speed.',
    ],
  },
  {
    id: 'anchorate',
    company: 'Anchorate',
    role: 'Co-Founder & CTO',
    period: 'Jan 2026 to Oct 2026',
    from: 12,
    to: 21,
    number: '195 ms',
    meaning: "for my model to read an agent's 100k-token history",
    headline: 'Ten months, a team of 7, Anchor8 and Cargonto, and a lot of growing as an engineer.',
    facts: [
      'Cofounded with my friend Vasu. Anchor8 sits between AI agents and their tools and checks every tool call and result, sending the unclear ones to humans. The first version is still on pip as "pip install anchor8".',
      'Ran a team of 7 from January through October 2026, and designed at system level instead of feature level for the first time.',
      'I designed the platform end to end: a Rust (Axum) gateway, a FastAPI classifier, Python and TypeScript SDKs, and a Next.js dashboard on PostgreSQL, Redis and S3-compatible storage. I also handled infrastructure and PR reviews.',
      'I built a8, a 124M-parameter risk classifier for the later design. It reads a 100k-token agent history in about 195 ms on one RTX 5070, for every tool call. It is still a prototype, not wired into the product.',
      "Anchorate was accepted into Anthropic's Claude Partner Program and NVIDIA Inception.",
    ],
    link: STORY,
  },
  {
    id: 'blinkadz',
    company: 'BlinkAdz',
    role: 'Software Engineering Intern',
    period: 'Feb 2025 to Apr 2025',
    from: 1,
    to: 3,
    number: '95%',
    meaning: 'less time spent making ads by hand',
    headline: 'First internship: LinkedIn APIs, LLM workflows and a Google ADK video ad pipeline in Jaipur.',
    facts: [
      'First internship, at the start of my 3rd year, sitting next to the CEO in an open office in Jaipur.',
      "Shipped features and integrated LinkedIn's marketing APIs, so customers could create and run ads and campaigns from the platform. That cut manual ad creation time by 95%.",
      'Then two months of research and then building an end-to-end video ad creation pipeline on Google ADK, which had only just been released, so everything was trial and error.',
    ],
    link: STORY,
  },
];

export const SCHOOL: Job = {
  id: 'school',
  company: 'Manipal University Jaipur',
  role: 'B.Tech, Computer Science',
  period: 'Aug 2022 to Jul 2026',
  number: '9.28',
  meaning: 'out of 10',
  headline: 'Computer Science, with a specialization in AI & ML.',
  facts: [
    "Dean's List and Student Excellence Award, all 8 semesters.",
    'Also spent an entire semester as Vice Chair of the IEEE GRSS (Geoscience and Remote Sensing Society) student chapter.',
    'Claude Certified Developer - Professional, from Anthropic, Nov 2026.',
  ],
  link: { name: 'The certificate', href: 'https://www.credly.com/badges/2c870b45-9153-49a7-ac2a-5497ef626dbf' },
};
