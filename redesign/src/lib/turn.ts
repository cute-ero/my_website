import { isSamePage, type Place } from './place.ts';

type Turn = `${Place['part']} ${Place['part']}`;

/** How one page changes into another: with a turn between two of them, as turn.css names it, or with
    dots (pageDots.ts). */
export type Change = Turn | 'dots';

/** Which change leads from one place to another on the wide site. A blog opens and closes with dots, and
    inside one page there is none. A phone has its own (src/pad/places.ts). */
export function turnOf(from: Place, to: Place): Change | undefined {
  if (isSamePage(from, to)) return undefined;
  if (from.blog || to.blog) return 'dots';
  return `${from.part} ${to.part}`;
}

interface Ground {
  // A screen of the phone's showcase has none: its own is in its picture.
  color?: string;
  // How round its corners are, only for what gets the whole screen of a phone.
  corner?: string;
  // The window has a see-through edge, so nothing may lie under it while it rests.
  isWindow: boolean;
}

const CLEAR = 'transparent';

/** What every box stands on that becomes another box, by its name in turn.css. */
function groundsOf(): Map<string, Ground> {
  const boxes = document.querySelectorAll('.box, .stop.here .window, .stop.here section > i, .grown, .play .here');
  const grounds = new Map<string, Ground>();
  for (const box of boxes) {
    const { viewTransitionName, viewTransitionClass, backgroundColor, borderTopLeftRadius } = getComputedStyle(box);
    if (viewTransitionClass !== 'piece') continue;
    grounds.set(viewTransitionName, {
      color: box.matches('.play .here') ? undefined : backgroundColor,
      corner: box.matches('.grown, .play .here') ? borderTopLeftRadius : undefined,
      isWindow: box.matches('.window'),
    });
  }
  return grounds;
}

/** The ground changes in the short moment between the words of both pages. The picture of the words
    has the old ground in it, so on another one its edge would show. */
function changeOf(from: Ground, to: Ground): Keyframe[] {
  const before = from.color ?? to.color;
  const after = to.color ?? from.color;
  return [
    { backgroundColor: from.isWindow ? CLEAR : before },
    { backgroundColor: before, offset: 0.22 },
    { backgroundColor: before, offset: from.isWindow ? 0.36 : 0.22 },
    { backgroundColor: after, offset: 0.48 },
    { backgroundColor: after, offset: 0.72 },
    { backgroundColor: to.isWindow ? CLEAR : after },
  ];
}

// A little shorter than `--turn-long`, so it is over before the boxes rest.
const GROUND_TIME = 590;

/** Gives every box that becomes another one its ground, under the words of both. What gets the whole
    screen of a phone loses its round corners on the way, and gets them back. */
function changeGrounds(before: Map<string, Ground>, after: Map<string, Ground>): Animation[] {
  const changes: Animation[] = [];
  function change(name: string, frames: Keyframe[]) {
    const pseudoElement = `::view-transition-image-pair(${name})`;
    changes.push(document.documentElement.animate(frames, { duration: GROUND_TIME, fill: 'both', pseudoElement }));
  }

  for (const [name, to] of after) {
    const from = before.get(name);
    if (!from) continue;
    change(name, changeOf(from, to));
    if (from.corner !== to.corner) {
      change(name, [{ borderRadius: from.corner }, { borderRadius: to.corner }]);
    }
  }
  return changes;
}

/** Safari keeps some animations of an earlier turn, and in the next one they would be over before it starts. */
function restartKept() {
  for (const animation of document.getAnimations()) {
    const { pseudoElement } = animation.effect as KeyframeEffect;
    if (!animation.currentTime || !pseudoElement?.startsWith('::view-transition')) continue;
    animation.currentTime = 0;
    animation.play();
  }
}

let last: ViewTransition | undefined;

/** Resolves when no page is turning. */
export async function afterTurn() {
  await last?.finished;
}

/** Ends the turn at once, if one is on its way. */
export function endTurn() {
  last?.skipTransition();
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
    .then(() => {
      restartKept();
      changes = changeGrounds(before, groundsOf());
    })
    // A turn that is ended before it began is no mistake.
    .catch(() => {});

  // While the pictures move, the browser gives no click to the page under them. So the first click
  // ends the turn, and is then given to what was pressed. The second click of a double click lands on the
  // new page, where nobody meant to press anything.
  async function passOn(event: MouseEvent) {
    if (event.target !== document.documentElement || event.detail > 1) return;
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
