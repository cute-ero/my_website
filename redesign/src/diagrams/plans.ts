// The system diagrams. A plan has nodes standing on a grid, straight wires between them, and runs:
// what happens, one step at a time. Places go from 0 to 100, across and down.
export interface Node {
  id: string;
  name: string;
  about?: string;
  x: number;
  // The rows it stands on. With two it is a tall box, which wires reach on both.
  rows: number[];
  // The parts this is about are filled, the ones around them are outlines.
  isMain?: boolean;
  // Off until a step wakes it.
  isAsleep?: boolean;
  // Drawn by something beside the sheet, so only its wires are here.
  isElsewhere?: boolean;
  // What runs behind it only passes by, and does not stop there.
  isPassedBy?: boolean;
  // What it does, said while it is pointed at.
  tells?: string;
}

// From one node to another on its row or in its column. It runs behind what stands between them.
export type Wire = [string, string];

export interface Step {
  // Which way things travel, as 'from>to'.
  send: string[];
  awake?: string[];
  // What the thing beside the sheet shows from this step on.
  shows?: string;
}

// All the steps of one thing that happens, and one short line about the whole of it. The line stays
// as it is from the first step to the last, so there is time to read it.
export interface Path {
  says?: string;
  steps: Step[];
}

export interface Run extends Path {
  name: string;
  says: string;
  // What is off from its start, until another run.
  off?: string[];
}

// A shade behind the nodes that make up one bigger thing, from its first row to its last.
export interface Area {
  name: string;
  rows: [number, number];
  // Where on its first row the name stands.
  nameAt: number;
}

export interface Plan {
  areas?: Area[];
  nodes: Node[];
  wires: Wire[];
  runs: Run[];
}

export type Point = [number, number];
export type Line = [Point, Point];

/** The straight line between two nodes: along the row they share, or down their column. */
export function lineOf(plan: Plan, [first, last]: Wire): Line {
  const [from, to] = [first, last].map((id) => plan.nodes.find((node) => node.id === id)!);
  if (from.x === to.x) {
    const isDown = from.rows[0] < to.rows[0];
    const [top, foot] = isDown ? [from, to] : [to, from];
    const down: Line = [
      [top.x, Math.max(...top.rows)],
      [foot.x, Math.min(...foot.rows)],
    ];
    return isDown ? down : [down[1], down[0]];
  }

  const row = from.rows.find((one) => to.rows.includes(one));
  if (row === undefined) throw new Error(`${first} and ${last} share no row and no column`);
  return [
    [from.x, row],
    [to.x, row],
  ];
}

const isBetween = (at: number, a: number, b: number) => at >= Math.min(a, b) && at <= Math.max(a, b);

/** Whether a place is on a line, its ends included. */
export function isOn([[x1, y1], [x2, y2]]: Line, [x, y]: Point): boolean {
  return isBetween(x, x1, x2) && isBetween(y, y1, y2);
}

/** Whether a line reaches a node, or runs behind it. */
export function meets(line: Line, node: Node): boolean {
  return node.rows.some((row) => isOn(line, [node.x, row]));
}

/** Where something is on a line, with share going from 0 to 1. */
export function pointOn([[x1, y1], [x2, y2]]: Line, share: number): Point {
  return [x1 + (x2 - x1) * share, y1 + (y2 - y1) * share];
}

// How big a node's box is, and a sheet, in rem.
export const BOX = { width: 8.75, height: 2.75 };

export interface Size {
  width: number;
  height: number;
}

/** Every node something stops at on its way ('from>to'), the first and last ones included. */
export function stopsOf(plan: Plan, way: string): string[] {
  const [first, last] = way.split('>');
  const line = lineOf(plan, [first, last]);
  const [[x, y]] = line;
  const awayFrom = (node: Node) => Math.min(...node.rows.map((row) => Math.abs(node.x - x) + Math.abs(row - y)));
  const between = plan.nodes.filter((node) => ![first, last].includes(node.id) && !node.isPassedBy && meets(line, node));
  between.sort((a, b) => awayFrom(a) - awayFrom(b));
  return [first, ...between.map((node) => node.id), last];
}

/** The part of the line between two nodes that is seen: from the edge of one box to the edge of the other. */
export function gapOf(plan: Plan, [first, last]: Wire, size: Size): Line {
  const [[x1, y1], [x2, y2]] = lineOf(plan, [first, last]);
  const edgeOf = (id: string) => {
    const isElsewhere = plan.nodes.find((node) => node.id === id)?.isElsewhere;
    if (isElsewhere) return [0, 0];
    return [(BOX.width / 2 / size.width) * 100, (BOX.height / 2 / size.height) * 100];
  };
  const [right, down] = [Math.sign(x2 - x1), Math.sign(y2 - y1)];
  const [from, to] = [edgeOf(first), edgeOf(last)];
  return [
    [x1 + right * from[0], y1 + down * from[1]],
    [x2 - right * to[0], y2 - down * to[1]],
  ];
}

/** How long a line is on a sheet, in rem. */
export function lengthOf([[x1, y1], [x2, y2]]: Line, size: Size): number {
  return Math.hypot(((x2 - x1) * size.width) / 100, ((y2 - y1) * size.height) / 100);
}
