<script lang="ts">
  import { BOX, lineOf, meets, TURNED_HEIGHT, type Node, type Plan, type Point } from './plans';

  // A plan drawn on its sheet: the nodes, the wires and whatever is on them right now. It stands
  // still by itself, and Diagram.svelte plays runs on it. `off` is what is off, and `lit` what was
  // just reached. Nodes can be pointed at only when somebody listens with `onpoint`.
  interface Props {
    plan: Plan;
    off?: Set<string>;
    lit?: string[];
    dots?: { key: string; at: Point }[];
    pointed?: Node;
    onpoint?: (node?: Node) => void;
    sheet?: HTMLElement;
  }

  const asleep = () => new Set(plan.nodes.filter((node) => node.isAsleep).map((node) => node.id));

  let { plan, off, lit = [], dots = [], pointed, onpoint, sheet = $bindable() }: Props = $props();

  const dark = $derived(off ?? asleep());
  const lines = $derived(
    plan.wires.map((wire) => {
      const line = lineOf(plan, wire);
      return { wire, line, seen: line.map(seenAt) };
    }),
  );
  const seenDots = $derived(dots.map(({ key, at }) => ({ key, at: seenAt(at) })));
  const nodes = $derived(plan.nodes.filter((node) => !node.isElsewhere));

  const wide = $derived(plan.turned ? `${plan.turned.wide}%` : `${BOX.width}rem`);
  const tall = $derived(plan.turned ? TURNED_HEIGHT : BOX.height);

  /** Where a place of the plan is on the screen: across, and down. */
  function seenAt([x, row]: Point): Point {
    return plan.turned ? [row, x] : [x, row];
  }

  /** The box of a node, from its first row to its last. */
  function boxOf({ x, rows }: Node): string {
    const [left, top] = seenAt([x, rows[0]]);
    const [right, foot] = seenAt([x, rows.at(-1)!]);
    return `left: ${left}%; top: ${top}%; width: calc(${right - left}% + var(--wide)); height: calc(${foot - top}% + var(--tall))`;
  }

  // A mouse points at a node and leaves it. A finger presses one, and presses it again to let it go.
  function enter(event: PointerEvent, node: Node) {
    const isLetGo = event.pointerType !== 'mouse' && node === pointed;
    onpoint?.(isLetGo ? undefined : node);
  }

  function leave(event: PointerEvent) {
    if (event.pointerType === 'mouse') onpoint?.();
  }
</script>

<div
  class={['sheet', { turned: plan.turned }]}
  bind:this={sheet}
  style:--wide={wide}
  style:--tall="{tall}rem"
  style:height={plan.turned && `${plan.turned.long}rem`}
>
  {#each plan.areas ?? [] as { name, rows, nameAt } (name)}
    <div class="area" style:top="{rows[0]}%" style:height="{rows[1] - rows[0]}%"></div>
    <p class="name" style:left="{nameAt}%" style:top="{rows[0]}%">{name}</p>
  {/each}
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    {#each lines as { wire, line, seen: [[x1, y1], [x2, y2]] } (wire.join())}
      <line class={{ off: wire.some((id) => dark.has(id)), pointed: pointed && meets(line, pointed) }} {x1} {y1} {x2} {y2} />
    {/each}
  </svg>
  {#each seenDots as { key, at: [left, top] } (key)}
    <i style:left="{left}%" style:top="{top}%"></i>
  {/each}
  {#each nodes as node (node.id)}
    <p
      class={['node', { main: node.isMain, off: dark.has(node.id), lit: lit.includes(node.id), pointed: node === pointed }]}
      style={boxOf(node)}
      onpointerenter={(event) => enter(event, node)}
      onpointerleave={leave}
    >
      <strong>{node.name}</strong>
      {#if node.about}<span>{node.about}</span>{/if}
    </p>
  {/each}
</div>

<style>
  .sheet {
    position: relative;
  }

  .area {
    position: absolute;
    inset-inline: 1.5rem -0.75rem;
    margin-block: calc(var(--tall) * -0.8);
    padding-block: calc(var(--tall) * 0.8);
    box-sizing: content-box;
    background: var(--shade);
    border-radius: 1.25rem;
    corner-shape: squircle;
  }

  .name {
    position: absolute;
    font-weight: 600;
    translate: -50% -50%;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: none;
    stroke: var(--ink);
    stroke-width: var(--line);
  }

  line {
    vector-effect: non-scaling-stroke;
  }

  line.off {
    stroke: var(--quiet);
    stroke-dasharray: 5 5;
  }

  line.pointed {
    stroke: var(--red);
  }

  i {
    position: absolute;
    z-index: 1;
    width: 0.8125rem;
    height: 0.8125rem;
    background: var(--red);
    border: 0.125rem solid var(--page);
    border-radius: 50%;
    translate: -50% -50%;
  }

  .node {
    position: absolute;
    z-index: 2;
    display: grid;
    place-content: center;
    justify-items: center;
    margin: calc(var(--tall) / -2) 0 0 calc(var(--wide) / -2);
    color: var(--ink);
    background: var(--page);
    border: var(--line) solid var(--ink);
    border-radius: 0.75rem;
    corner-shape: squircle;
    font-size: var(--size-small);
    line-height: 1.2;
    white-space: nowrap;
    transition:
      color 300ms,
      background 300ms,
      border-color 160ms,
      box-shadow 160ms;
  }

  .node strong {
    font-weight: 600;
  }

  .node span {
    font-size: 0.75rem;
  }

  .turned {
    min-width: 14.5rem;
  }

  /* Narrow boxes, so their words take more lines. */
  .turned .node {
    grid-template-columns: minmax(0, 1fr);
    font-size: 0.75rem;
    letter-spacing: -0.03em;
    line-height: 1.1;
    text-align: center;
    white-space: normal;
    hyphens: auto;
  }

  .turned .node span {
    font-size: 0.6875rem;
  }

  .main {
    color: var(--page);
    background: var(--ink);
  }

  .off {
    background: var(--page);
    border-color: var(--quiet);
    color: var(--quiet);
    border-style: dashed;
  }

  .node.pointed {
    border-color: var(--red);
  }

  /* Something just got here. */
  .lit {
    border-color: var(--red);
    border-style: solid;
    box-shadow: var(--lit);
  }
</style>
