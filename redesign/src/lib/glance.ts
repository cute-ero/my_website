import { LATEST_BLOG } from './notes.ts';

// What home says about me, and about each job and project once it is clicked. Facts are from the
// live site (site.ts and projects.ts on dev), the projects' own repos and me. Each has four to six
// points: first an introduction, then different feats of about the same length, two lines each.
// One feat that needs the room may take four lines.
// Every point makes sense alone, to someone who has never heard of the job or project. Stars mark
// its key words, one or two in each: the page shows those in full ink and the rest quiet.
export interface Item {
  id: string;
  name: string;
  // Under its name in the list: my role in a job, or a project's description on GitHub.
  about: string;
  // Only for a job: the one thing the middle box shows under a heading.
  period?: string;
  points: string[];
  github?: string;
  // Only for a project people can open in the browser.
  live?: string;
}

// One line of a list that leads somewhere.
export interface Row {
  href: string;
  name: string;
  text?: string;
  // At the end of the line, like a date.
  aside?: string;
  isOpen?: boolean;
  // Its page was open last, so its list is scrolled to it.
  wasOpen?: boolean;
}

// So many rows of a list show at first.
export const SHOWN = 5;

export const ABOUT_ME = [
  'Software Engineer (*Applied AI\u00a0&\u00a0ML, Backend & Distributed Systems*)',
  '2026 CS graduate, based in *Jaipur, India*',
];

// The two most impressive things, each with a window in the showcase, and the newest blog.
export const QUICK_LINKS: Row[] = [
  { href: '#showcase', name: 'My Flagship Project', text: 'Breader' },
  { href: '#showcase/pde', name: 'My Most Recent Professional Work', text: 'Applied AI @ Precision Design & Engineering' },
  { href: `/scratchpad/${LATEST_BLOG.id}`, name: 'My Latest Blog', text: LATEST_BLOG.name },
];

export const EXPERIENCE: Item[] = [
  {
    id: 'pde',
    name: 'Precision Design & Engineering',
    about: 'Generative AI Engineer Trainee',
    period: 'Sep 2026 - Present',
    points: [
      'Full-time role at a steel detailing company, building *applied AI systems* for the steel detailing team in their internal cloud system.',
      'Built a *custom harness* that lets AI read steel drawings at *less than half the old cost*.',
      'Built *CNC verification* that reads PDF vectors to check machine files, with LLM fallback.',
      'Invented *Welga*, a vision algorithm that splits a drawing into parts. *Patent being prepared*.',
      'Built an *LLM gateway* that queues AI calls from every app, to stay within the rate limits.',
      'Built a *PDF scheduler* that runs jobs by memory needed, which stopped the server crashing.',
    ],
  },
  {
    id: 'anthology',
    name: 'Anthology',
    about: 'ML Engineer',
    period: 'Oct 2026 - Nov 2026',
    points: [
      'Worked remotely with a San Francisco team at Polymath, which is backed by *Y Combinator*.',
      'Made Kokoro-82M, a text-to-speech AI model, run up to *1.5x faster* on NVIDIA H100 GPUs.',
      'Wrote custom GPU code in Triton and CUDA that ran *3,264 requests* without a single failure.',
      'Designed a *reinforcement learning task* that trains AI agents to speed up GPU inference.',
    ],
  },
  {
    id: 'anchorate',
    name: 'Anchorate',
    about: 'Co-Founder & CTO',
    period: 'Jan 2026 - Oct 2026',
    points: [
      'Cofounded Anchorate with my friend Vasu and *led a team of 7* from January to October 2026.',
      'Built Anchor8, which *checks every tool call* an AI agent makes and asks a human if unsure.',
      'Designed Anchor8 *end to end*: Rust gateway, FastAPI classifier, SDKs and Next.js dashboard.',
      "Prototyped a *124M model* that rates how risky an AI agent's tool call is in about 195 ms.",
      "Got Anchorate into Anthropic's *Claude Partner Program* and the *NVIDIA Inception* program.",
    ],
  },
  {
    id: 'blinkadz',
    name: 'BlinkAdz',
    about: 'Software Engineering Intern',
    period: 'Feb 2025 - Apr 2025',
    points: [
      '*First internship*, early in my third year of college, sitting next to the CEO in Jaipur.',
      'Let customers run LinkedIn ads straight from BlinkAdz, which *cut manual ad work by 95%*.',
      'Built a pipeline that *makes video ads from start to end*, after two months of research.',
      'Worked with *Google ADK* when it had only just come out, so it was all trial and error.',
    ],
  },
];

export const PROJECTS: Item[] = [
  {
    id: 'breader',
    name: 'Breader',
    about: 'A feature rich e-reader for books and manga.',
    points: [
      'Free e-reader for books and manga that runs in the browser, with *over 10,000 readers* around the world.',
      'Reads books aloud in *15 languages*, and keeps going with the screen locked, like a podcast.',
      'Built an AI pipeline that reads a whole book, *casts a voice for each character*, marks who says every line, picks music for each scene and writes spoiler-free recap notes.',
      '*Fine-tuned a vision model* on 771 manga pages so phones can show one panel at a time.',
      '*Runs free on a home laptop*, and a cloud server wakes up to take over if the laptop stops.',
    ],
    github: 'https://github.com/cute-ero/breader',
    live: 'https://breader.site',
  },
  {
    id: 'jello',
    name: 'Jello',
    about: 'Digital Audio Workstation (DAW) for end-to-end music production.',
    points: [
      '*Music studio for macOS and Windows*, played on a normal computer keyboard instead of a piano or MIDI gear.',
      'Wrote the *sound engine from scratch in C++*, including the synth, effects and song mixer.',
      'Recreated *a guitar and a flute in pure code*, by copying how strings and air really move.',
      'Built an AI agent that can write notes, shape sounds and *mix a whole song* when asked.',
      'Lights up the *best next chords* on the keyboard while a song is written, strongest first.',
      'The first song made fully in Jello is out, a four and a half minute track called *jellybean*.',
    ],
    github: 'https://github.com/cute-ero/jello',
  },
  {
    id: 'paribelle',
    name: 'PariBelle Ecosystem',
    about: 'AI assisted business management suite including order & stock management, accounting and marketing (social media posts and ads).',
    points: [
      "Complete software for my family's fashion business: an *online shop, an order system and an AI agent*.",
      'Co-built the paribelle.in online shop, which has taken *real customer orders* since July 2026.',
      'Built POM, the order system my family uses daily, replacing an *INR 42,000 a year tool*.',
      'Built Seelie, an AI agent for stock, listings and ads that *asks before spending any money*.',
      'Built *AI product photoshoots* that check the colours against a photo of the real garment.',
      'Keeps two copies of the database in sync every second, so the shop *survives an outage*.',
    ],
    github: 'https://github.com/cute-ero/pom',
    live: 'https://paribelle.in',
  },
  {
    id: 'dodo',
    name: 'Dodo',
    about: 'Web framework with AI agents, GPU and computer vision natively supported in Mojo.',
    points: [
      'Open source *web framework for Mojo*, a new programming language made for fast AI and GPU code.',
      'Wrote *database drivers* in Mojo for PostgreSQL, MySQL, Redis, MongoDB and ClickHouse.',
      'Catches wrong paths and types *while the code compiles*, before any user can run into them.',
      'Runs *43 fuzz tests* that throw broken data at the server to find crashes before users do.',
      'Includes an *MCP server*, so AI coding agents can run tests, read logs and send requests.',
      "Got *version 0.0.1 accepted* into the community package channel run by Modular, Mojo's maker.",
    ],
    github: 'https://github.com/dodo-mojo/dodo',
  },
];

export function itemOf(id: string | undefined): Item | undefined {
  return [...EXPERIENCE, ...PROJECTS].find((item) => item.id === id);
}
