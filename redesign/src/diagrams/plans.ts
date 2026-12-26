// The system diagrams. A plan has nodes standing on a sheet (x and y from 0 to 100), wires
// between them, and runs: what happens, one step at a time.
export interface Node {
  id: string;
  name: string;
  about?: string;
  at: [number, number];
  // The parts this is about are filled, the ones around them are outlines.
  isMain?: boolean;
  // Off until a step wakes it.
  isAsleep?: boolean;
}

export interface Wire {
  between: [string, string];
  // How far the wire bows to its left, seen from the first end.
  bend?: number;
  // Only used when something goes wrong or on request.
  isRare?: boolean;
}

export interface Step {
  // Which way things travel, as 'from>to'.
  send: string[];
  says: string;
  off?: string[];
  awake?: string[];
}

export interface Run {
  name: string;
  steps: Step[];
}

export interface Plan {
  nodes: Node[];
  wires: Wire[];
  runs: Run[];
}

export const BREADER_PLAN: Plan = {
  nodes: [
    { id: 'reader', name: 'Reader', at: [9, 50] },
    { id: 'oregon', name: 'Oregon', about: 'GCP', at: [45, 13] },
    { id: 'home', name: 'ThinkPad', about: 'India', at: [45, 50], isMain: true },
    { id: 'singapore', name: 'Singapore', about: 'Azure', at: [45, 87], isAsleep: true },
    { id: 'mumbai', name: 'Mumbai', about: 'Database', at: [87, 28], isMain: true },
    { id: 'watcher', name: 'Watcher', about: 'AWS', at: [87, 74] },
  ],
  wires: [
    { between: ['reader', 'oregon'] },
    { between: ['reader', 'home'] },
    { between: ['reader', 'singapore'], isRare: true },
    { between: ['home', 'mumbai'] },
    { between: ['oregon', 'mumbai'] },
    { between: ['watcher', 'home'], isRare: true },
    { between: ['watcher', 'singapore'], isRare: true },
  ],
  runs: [
    {
      name: 'Read',
      steps: [
        { send: ['reader>oregon', 'reader>home'], says: 'The app times every server' },
        { send: ['home>reader'], says: 'The fastest one sends the page' },
      ],
    },
    {
      name: 'Write',
      steps: [
        { send: ['reader>home'], says: 'A reader saves something' },
        { send: ['home>mumbai'], says: 'Mumbai takes every write' },
        { send: ['mumbai>home', 'mumbai>oregon'], says: 'The copies follow a second later' },
      ],
    },
    {
      name: 'ThinkPad off',
      steps: [
        { send: ['watcher>home'], off: ['home'], says: 'My ThinkPad goes quiet' },
        { send: ['watcher>home'], off: ['home'], says: 'AWS keeps checking for 10 minutes' },
        { send: ['watcher>singapore'], off: ['home'], awake: ['singapore'], says: 'Then it wakes a sleeping server' },
        { send: ['reader>singapore', 'singapore>reader'], off: ['home'], awake: ['singapore'], says: 'Readers just carry on' },
      ],
    },
  ],
};

// The wire a thing travels on, and which way it goes.
export function wireOf(plan: Plan, way: string): { wire: Wire; isBack: boolean } | undefined {
  const [from, to] = way.split('>');
  // A pair of nodes may have a second, bowed wire for the way back, so the exact one is first.
  const straight = plan.wires.find(({ between }) => between[0] === from && between[1] === to);
  if (straight) return { wire: straight, isBack: false };
  const back = plan.wires.find(({ between }) => between[0] === to && between[1] === from);
  return back && { wire: back, isBack: true };
}

// Three points of a wire: its ends and the handle that bows it.
export function bowOf(plan: Plan, { between, bend = 0 }: Wire): [number, number][] {
  const [from, to] = between.map((id) => plan.nodes.find((node) => node.id === id)!.at);
  const [across, down] = [to[0] - from[0], to[1] - from[1]];
  const size = Math.hypot(across, down);
  const handle: [number, number] = [(from[0] + to[0]) / 2 + (down / size) * bend * 2, (from[1] + to[1]) / 2 - (across / size) * bend * 2];
  return [from, handle, to];
}

// Where something is on a bowed wire, with share going from 0 to 1.
export function pointOn([from, handle, to]: [number, number][], share: number): [number, number] {
  const rest = 1 - share;
  const at = (axis: 0 | 1) => rest * rest * from[axis] + 2 * rest * share * handle[axis] + share * share * to[axis];
  return [at(0), at(1)];
}
