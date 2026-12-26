# Redesign

The new personal site: Svelte 5, Vite, plain CSS, desktop only. `npm run dev` opens it on
http://localhost:5180. The live site in `../frontend` stays as it is until this one replaces it.

## Look

- White is the only background, with a lot of whitespace. Components are squircle outlines on the
  same white.
- Mostly ink on white. Every color has a job: red is what is selected, pointed at or moving. Gold,
  red and ink together are only the blocks a project window stands on.
- Overpass Mono. Headlines are sentence size, never huge. Very few words.
- No background pattern, no decorative shapes, no icons for projects, no arrows on buttons. Before
  adding a color, a line or a shape, say what it is for.
- No headline or intro line on home.
- Nothing moves before a click. Hover changes only color.
- Real facts only, from the live site.

## Pages

| Address | What |
|---|---|
| `#home` | One screen that never scrolls: experience left, projects right, my summary, stack and links in the middle. A 10-second glance. |
| `#home/breader` | The same, with the middle about Breader. Works for every job and project. |
| `#showcase` | Breader in a window over five color blocks, with its live system diagram. |
| `#scratchpad` | Not designed yet, so it is empty. |

The nav always stays on top. The word of the open page is red. There is no experience or contact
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
  Every point makes sense alone, to someone who knows nothing about the work: no "it", no inside
  words. Each is a different feat, ends with a full stop and rarely says "I". Project facts are
  checked in the project's own repo, not only its README. The text under a project's name is its
  GitHub description. The tech stack shows only with my summary.
- `src/showcase/`: the page behind `#showcase`.
- `src/lib/`: the content (`content.ts`, `glance.ts`, `stack.ts`, `notes.ts`) and the addresses
  (`place.ts`).

`npm test`, `npm run check` and `npm run build` have to pass.
