import { isSamePage, type Place } from './place.ts';

type Turn = `${Place['part']} ${Place['part']}`;

/** Which turn leads from one place to another: the two pages it is between, as turn.css names them, or
    'blog' when one of them is a blog (pageDots.ts). A change inside one page has none. */
export function turnOf(from: Place, to: Place): Turn | 'blog' | undefined {
  if (isSamePage(from, to)) return undefined;
  if (from.blog || to.blog) return 'blog';
  return `${from.part} ${to.part}`;
}

interface Ground {
  color: string;
  // The window has a see-through edge, so nothing may lie under it while it rests.
  isWindow: boolean;
}

const CLEAR = 'transparent';

/** What every box stands on that becomes another box, by its name in turn.css. */
function groundsOf(): Map<string, Ground> {
  const boxes = document.querySelectorAll('.box, .stop.here .window, .stop.here section > i');
  const grounds = new Map<string, Ground>();
  for (const box of boxes) {
    const { viewTransitionName, viewTransitionClass, backgroundColor } = getComputedStyle(box);
    if (viewTransitionClass !== 'piece') continue;
    grounds.set(viewTransitionName, { color: backgroundColor, isWindow: box.matches('.window') });
  }
  return grounds;
}

/** The ground changes in the short moment between the words of both pages. The picture of the words
    has the old ground in it, so on another one its edge would show. */
function changeOf(from: Ground, to: Ground): Keyframe[] {
  return [
    { backgroundColor: from.isWindow ? CLEAR : from.color },
    { backgroundColor: from.color, offset: 0.22 },
    { backgroundColor: from.color, offset: from.isWindow ? 0.36 : 0.22 },
    { backgroundColor: to.color, offset: 0.48 },
    { backgroundColor: to.color, offset: 0.72 },
    { backgroundColor: to.isWindow ? CLEAR : to.color },
  ];
}

// A little shorter than `--turn-long`, so it is over before the boxes rest.
const GROUND_TIME = 590;

/** Gives every box that becomes another one its ground, under the words of both. */
function changeGrounds(before: Map<string, Ground>, after: Map<string, Ground>): Animation[] {
  const changes: Animation[] = [];
  for (const [name, to] of after) {
    const from = before.get(name);
    if (!from) continue;
    const change = document.documentElement.animate(changeOf(from, to), {
      duration: GROUND_TIME,
      fill: 'both',
      pseudoElement: `::view-transition-image-pair(${name})`,
    });
    changes.push(change);
  }
  return changes;
}

let last: ViewTransition | undefined;

/** Resolves when no page is turning. */
export async function afterTurn() {
  await last?.finished;
}

/** Plays a turn of turn.css around `show`, which puts the next page in place. */
export function turn(name: Turn, show: () => void) {
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isCalm || !('startViewTransition' in document)) {
    show();
    return;
  }

  const { dataset } = document.documentElement;
  dataset.turn = name;
  const before = groundsOf();
  const transition = document.startViewTransition(show);
  last = transition;
  let changes: Animation[] = [];

  transition.ready
    .then(() => (changes = changeGrounds(before, groundsOf())))
    // A turn that is ended before it began is no mistake.
    .catch(() => {});

  // While the pictures move, the browser gives no click to the page under them. So the first click
  // ends the turn, and is then given to what was pressed.
  async function passOn(event: MouseEvent) {
    if (event.target !== document.documentElement) return;
    removeEventListener('click', passOn);
    transition.skipTransition();
    await transition.finished;
    const pressed = document.elementFromPoint(event.clientX, event.clientY);
    if (pressed instanceof HTMLElement || pressed instanceof SVGElement) {
      pressed.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }
  }

  addEventListener('click', passOn);
  transition.finished.finally(() => {
    removeEventListener('click', passOn);
    // Left alone they would color the next turn too.
    changes.forEach((change) => change.cancel());
    // Another turn may have started by now, and that one needs its name.
    if (last === transition) delete dataset.turn;
  });
}
