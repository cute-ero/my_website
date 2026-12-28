# Redesign

The new personal site: Svelte 5, Vite, plain CSS, desktop only. `npm run dev` opens it on
http://localhost:5180. The live site in `../frontend` stays as it is until this one replaces it.

## Look

- White is the only background in light mode, with a lot of whitespace. Components are squircle boxes with no
  outline, only a shade a little darker than the page (`--shade`).
- Dark mode has colors of its own, not the light ones swapped: Breader's pure black page, `#141414`
  boxes, white words and grey for the quiet ones. Red and gold stay the same. The site opens light and remembers
  the choice.
- Mostly ink on the page. Every color has a job: red is what is selected, pointed at or moving. Gold,
  red and ink together are the blocks a project window stands on and the boxes of the scratchpad. Home's
  headings are gold as a trial (`--gold-text`, a deeper gold on the light page so it can be read).
- Overpass Mono. Headlines are sentence size, never huge. Very few words.
- No background pattern, no decorative shapes, no icons for projects, no arrows on buttons. Before
  adding a color, a line or a shape, say what it is for.
- No headline or intro line on home.
- Nothing moves by itself before a click. In the boxes hover is a barely lighter surface
  (`--shade-hover`), and a row's words lean in by 0.25rem. Red on hover is only for the nav bar: in the
  boxes red means the row that is open.
- One big movement between pages, always 0.64 seconds long, with a soft start and a long soft landing.
  Faster ones, and ones that rush off, felt instant. Home and the showcase: the middle box grows into
  the window on screen, the sides slide away and the blocks unfold from behind it, and color is only
  seen at the end. The showcase and the scratchpad: the blocks of color become its boxes. Home and the
  scratchpad: the boxes of one slide out to their own sides, those of the other slide in from theirs
  and lock together. A blog opens and closes in place, with dots (`src/lib/pageDots.ts`): every letter
  shrinks to a dot and opens as a letter of the other page, and the boxes break into dots of their own
  color. Its name floating from the list to the top of its page was rejected.
- Nothing may appear or vanish in one frame in a turn, not even the window's faint edge. Words of two
  pages never lie over each other, and blocks never shine through a window.
- Dots: when a click changes the words in the middle box, every letter shrinks to a dot, the dots
  drift to new places close by, and each opens into a new letter. Dots that become key words or a
  heading are red or gold. It starts at the click, takes 0.8 seconds and is never the same twice.
  Only the row that was pressed waits until it is over. Any other one takes over at once, and the
  dots go on from where they are.
- A label with one or two words shows when an icon is pointed at. Only icons have one: nav links, quick
  links, jobs and projects say what they are already.
- A system diagram is a grid with as few wires as it can have, each one straight, none crossing another
  or passing behind a node it has nothing to do with. If a wire needs a bend, move the node.
- Under a diagram is one short line about all of what is happening now, never one for each step. It
  stays until that is over, and at least 3 seconds, so it can be read.
- Real facts only, from the live site.

## Pages

| Address | What |
|---|---|
| `#home` | One screen that never scrolls: experience left, projects right, About Me, Quick Links and contact icons in the middle. A 10-second glance. |
| `#home/breader` | The same, with the middle about Breader. Works for every job and project. |
| `#showcase` | One window for each thing to show, all the same size. One push of the wheel, one swipe or one key glides to the next in 0.9 seconds, however small it is (`src/lib/pushes.ts`, `src/showcase/glide.ts`). Breader is first, over five color blocks, with two tabs: `Desktop` is the app itself, `Mobile & Infra` is the app on a phone beside the map of what runs it. `#showcase/pde` is the second, the work at PDE, with three tabs: `Overview`, `Harness & CNC` and `LLM Gateway`. The overview has a few words, then only what has no tab of its own: Welga and the PDF scheduler, both to play with. |
| `/scratchpad` | Everything on it, on one screen that never scrolls. Every list shows its newest five, scrolls inside its box and has a color of its own: gold, ink or red. The boxes lie close together with seams that do not line up, like the blocks in the showcase. The open note stands on the color of the list it came from: its words change with dots, and the old color breaks into dots too (`src/lib/halftone.ts`), starting at the click. The fewer words a note has, the bigger they are. |
| `/scratchpad#heisenbug` | The same, with that note open. |
| `/scratchpad/<blog>` | One blog alone on its page with only the nav, so its link can be sent to anyone. It is as wide as the nav: its name stays on the left while the text scrolls. Over the name stands `< back`, which leads to where the reader came from, or to the scratchpad. The addresses are the live site's, so old links go on working. |

The nav always stays on top. The word of the open page is red. In its middle are two buttons: dark or
light, and sound. There is no experience or contact
page: jobs open on home, and email, GitHub, LinkedIn and the resume are icons in the middle box on home. The mail icon copies the address.

Four projects for now: Breader, Jello, PariBelle Ecosystem and Dodo. On home each has a
GitHub button, and a Live button only when it has a live site. Only Breader is in the showcase.
System diagrams belong on the showcase page, not on home.

## Code

- `src/tokens.css`: colors, sizes, motion. `--cell` is the step for places; the root font size grows
  with the window (16px at 1440 by 812), so everything is in rem and home always fits.
- `src/diagrams/`: `plans.ts` says what a diagram is made of (nodes, wires, runs) and `Diagram.svelte`
  draws and plays it. A new diagram is only a new plan, and `plans.test.ts` checks its wires are
  straight. `breaderPlan.ts` is Breader's, with everything on its
  own admin page's map. `asks.ts` turns what the app in the phone really asks for into dots on it, so
  opening a manga there moves them. `ThinkPad off` really turns it off for the app too: it moves to GCP
  and Azure and reads on.
- `cncPlan.ts` is the harness and CNC verification. A step's `shows` changes the example part beside it
  (`src/showcase/pde/part.ts`, drawn for this page, no customer's).
- On every diagram a dot goes to the next box, the box's whole outline turns red (`--lit`), and only then
  the dot goes on. A box in between is a stop too (`stopsOf` in `plans.ts`), unless it is only passed by.
- `src/showcase/pde/`: the PDE window. `scheduler.ts` has the PDF scheduler's real rules and job sizes. `seats.ts` has the LLM gateway's real rules (one seat more, or half),
  ten times as fast, and `traffic.ts` plays made-up calls through them. Checked in psd's own code. No
  customer names, job numbers or prices there, and Welga only by what it does: its patent is not filed yet.
- A box in one of our colors gets `on-gold`, `on-red` or `on-ink` (`src/base.css`). Inside it the usual names
  (`--ink`, `--quiet`, `--page`) mean other colors, so nothing in the box has to know. In dark mode ink is
  white, as in the showcase. White on red is only just easy enough to read, so red never gets lighter.
- The scroll bar (`src/base.css`) is the same everywhere: a thin pill, no arrows, nothing behind it.
- `src/named.css`: the hover label. An icon gets one with the class `named` and its `aria-label`.
- `src/home/`: the three boxes. What the middle says about a job or project is in
  `src/lib/glance.ts`: four to six points each, the first an introduction, the rest two lines long.
  One feat that needs the room may take four lines, like Breader's AI pipeline.
- In the middle box only a job has words under its heading: its dates, like "Sep 2026 - Present". The
  role is only in the list, and a project has nothing there.
- Stars in a point mark its key words, one or two in each. They show in full ink, the rest is quiet,
  so a glance catches only the feats. The only lines in the boxes on home are the ones after a
  heading (`.heading`), from the foot of its letters to the edge. Rows start at the top with one equal
  gap (`--row-gap`: about 34px between jobs, 38px between projects), never spread to fill a box. There
  is more room between two sections than inside one.
  Every point makes sense alone, to someone who knows nothing about the work: no "it", no inside
  words. Each is a different feat, ends with a full stop and rarely says "I". Project facts are
  checked in the project's own repo, not only its README. The text under a project's name is its
  GitHub description. There is no tech stack on home.
  Quick Links (`QUICK_LINKS`) are three: Breader and the PDE work, each with a window in the showcase
  and the newest blog (`LATEST_BLOG`, always the first blog in
  `notes.ts`). What the live site calls writeups are blogs here.
- The dots: `src/lib/letters.ts` reads every letter off the page, `src/lib/dots.ts` works out where each
  one goes (only sums, all tested), and `src/lib/playDots.ts` draws them on a canvas over the box. The
  real words are there from the start, only see-through, so they can be clicked and read out at once.
  Skipped for people who ask for less motion.
- `src/showcase/`: `Showcase.svelte` lists the windows, one file each, and `Window.svelte` is the frame
  and blocks they share. A new window is a new file and one more line in that list.
- `src/site/ThemeToggle.svelte`: Breader's sun and moon, with the same shapes and timing. The page
  changes at the moment the picture starts to turn.
- `src/site/Sound.svelte`: one hour of lofi on loop, loaded at the first press, playing on across
  pages. `public/media/lofi.m4a` is 23 songs of "Lo-fi And Chill" by HoliznaCC0 (Free Music Archive,
  public domain, CC0), joined with 3 second blends and evened to -20 LUFS.
- `src/scratchpad/`: `Scratchpad.svelte` is the list and the notes, `Blog.svelte` one blog's page. The
  middle boxes here and on home are the same `src/site/DotsBox.svelte`. Lists are held to five rows by
  `src/site/ScrollList.svelte`. A picture of a system is never an image: a blog has a `map`, a plan drawn
  by `src/diagrams/Board.svelte`, the part of a diagram that stands still. It does not answer the pointer.
- A link to another page of the site is followed without loading everything again (`src/lib/follow.ts`),
  so the music plays on.
- Before this goes live the host has to answer every `/scratchpad/...` address with the page, and each
  blog needs its own title and picture in the HTML for link previews. Comments are not here yet.
- `src/turn.css` and `src/lib/turn.ts`: how a page turns into another, made with view transitions. What a
  turn starts has to end with it, or it colors the next one. The Breader app starts after the first turn,
  not in it, as it would make it stutter. Every page keeps its scroll place in the history (`App.svelte`).
  A click ends it early, and it is skipped for people who ask for less motion.
- `src/lib/`: the content (`content.ts`, `glance.ts`, `notes.ts`) and the addresses
  (`place.ts`).

## Breader in the window

It is Breader's own app, never a redrawing of it: its frontend, built as it is into `public/breader/`
and shown in an iframe. `node demo/build.mjs <breader checkout>` builds it again after Breader changes.

- `demo/server/` is a pretend server inside the page. It answers every ask the app makes from files
  on this site, so there are no models, no database and nothing leaves the site. What it cannot do
  (send a bug report, make an audiobook) says "That isn't in this demo."
- `public/breader/alice.json`: Alice's cast, voice marks and Revisit notes, made with Breader's own tools.
  The book has no background music.
- `public/breader/speech/`: every line of the book already read, in the voices Breader's cast gives
  them. A line asked for in a voice that was not recorded is read in the one that was (`clips.ts`).
- `public/breader/manga/`: five chapters of "Give My Regards to Black Jack" by SHUHO SATO, with panels
  from Breader's own model. The licence asks for that title and that name exactly as written, and an
  email to info@densho810.com within a month of publishing.
- `demo/make/` made these three. The build leaves them alone.
- `demo/server/seed.ts` is how it is found the first time: the book in pages, the manga left to right and a
  panel at a time. Raise its `VERSION` after a change, so earlier visitors get it too.
- The app follows the site's light or dark, and stops reading when its window is scrolled away.

`npm test`, `npm run check` and `npm run build` have to pass.
