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
  red and ink together are only the blocks a project window stands on.
- Overpass Mono. Headlines are sentence size, never huge. Very few words.
- No background pattern, no decorative shapes, no icons for projects, no arrows on buttons. Before
  adding a color, a line or a shape, say what it is for.
- No headline or intro line on home.
- Nothing moves by itself before a click. In the boxes hover is a barely lighter surface
  (`--shade-hover`), and a row's words lean in by 0.25rem. Red on hover is only for the nav bar: in the
  boxes red means the row that is open.
- One big movement: the middle box on home grows into the first showcase window, and back.
- Dots: when a click changes the words in the middle box, every letter shrinks to a dot, the dots
  drift to new places close by, and each opens into a new letter. Dots that become key words or a
  heading are red or gold. It starts at the click, takes 0.8 seconds and is never the same twice.
  Only the row that was pressed waits until it is over. Any other one takes over at once, and the
  dots go on from where they are.
- Real facts only, from the live site.

## Pages

| Address | What |
|---|---|
| `#home` | One screen that never scrolls: experience left, projects right, About Me, Quick Links and contact icons in the middle. A 10-second glance. |
| `#home/breader` | The same, with the middle about Breader. Works for every job and project. |
| `#showcase` | One window for each thing to show, all the same size. Scrolling glides to the next and always rests on one. Breader is first, over five color blocks, with its live system diagram. `#showcase/pde` is the second, a placeholder for now. |
| `#scratchpad` | Not designed yet, so it is empty. |

The nav always stays on top. The word of the open page is red. In its middle are two buttons: dark or
light, and sound. There is no experience or contact
page: jobs open on home, and email, GitHub, LinkedIn and the resume are icons in the middle box on home. The mail icon copies the address.

Four projects for now: Breader, Jello, PariBelle Ecosystem and Dodo. On home each has a
GitHub button, and a Live button only when it has a live site. Only Breader is in the showcase.
System diagrams belong on the showcase page, not on home.

## Code

- `src/tokens.css`: colors, sizes, motion. `--cell` is the step for places; the root font size grows
  with the window (16px at 1440 by 812), so everything is in rem and home always fits.
- `src/diagrams/`: `plans.ts` holds a diagram as data (nodes, wires, runs), `Diagram.svelte` draws
  and plays it. A new diagram is only a new plan. Scratchpad articles will use the same part.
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
  (PDE's is a placeholder for now), and the newest blog (`LATEST_BLOG`, always the first blog in
  `notes.ts`). It opens on the live site until the scratchpad page exists here. What the live site
  calls writeups are blogs here.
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
- `src/turn.css` and `src/lib/turn.ts`: how home turns into the showcase, made with view transitions.
  A click ends it early, and it is skipped for people who ask for less motion.
- `src/lib/`: the content (`content.ts`, `glance.ts`, `stack.ts`, `notes.ts`) and the addresses
  (`place.ts`).

`npm test`, `npm run check` and `npm run build` have to pass.
