<script lang="ts">
  import { onMount } from 'svelte';
  import Runs from '../../diagrams/Runs.svelte';
  import { Frames } from '../../lib/frames';
  import { CUT_BELOW, GROW_ABOVE } from './seats';
  import { DAYS, shareGone, shareLeft, Traffic, type Day, type Pool, type PoolName } from './traffic';

  // Places on the sheet, from 0 to 100: the apps on the left, the gateway, the providers on the right.
  const APPS = [
    { name: 'AI assistant', about: 'Chat', y: 12 },
    { name: 'Drawing reader', about: 'Harness', y: 37 },
    { name: 'BOM reader', about: 'Parts lists', y: 62 },
    { name: 'Notes & logs', about: 'Drawing notes', y: 87 },
  ];
  const PROVIDERS: { id: PoolName; name: string; y: number }[] = [
    { id: 'openai', name: 'OpenAI', y: 27 },
    { id: 'anthropic', name: 'Anthropic', y: 75 },
  ];
  const edges = { app: 13.6, gateIn: 21.5, gateOut: 76, provider: 84 };

  interface Dot {
    key: string;
    // How far it is from the apps to the providers, and which row it is on.
    along: number;
    row: number;
  }

  let day = $state.raw<Day>();
  let pools = $state.raw<Pool[]>(new Traffic(DAYS[0]).pools);
  let dots = $state.raw<Dot[]>([]);
  let isPlaying = $state(false);
  let lit = $state.raw<string[]>([]);
  let traffic: Traffic;
  const frames = new Frames(draw);

  /** A place on the sheet, as styles. */
  function at(along: number, row: number): string {
    return `left: ${along}%; top: ${row}%`;
  }

  /** The two ends of a wire on one row. */
  function ends(from: number, to: number, row: number) {
    return { x1: from, y1: row, x2: to, y2: row };
  }

  const isOpen = $derived(day?.hasGateway === false);
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)');
  const lanes = $derived(PROVIDERS.map((provider) => ({ ...provider, pool: pools.find((pool) => pool.name === provider.id)! })));

  function dotsOf({ coming, pools, now }: Traffic): Dot[] {
    if (isCalm.matches) return [];
    const toGateway = coming.map(({ call, share }) => ({
      key: `in${call.id}`,
      along: edges.app + (edges.gateIn - edges.app) * share,
      row: APPS[call.app].y,
    }));
    const toProvider = pools.flatMap((pool) => {
      const { y } = PROVIDERS.find(({ id }) => id === pool.name)!;
      const going = pool.running.filter((call) => shareGone(call, now) < 1);
      return going.map((call) => ({
        key: `out${call.id}`,
        along: edges.gateOut + (edges.provider - edges.gateOut) * shareGone(call, now),
        row: y,
      }));
    });
    return [...toGateway, ...toProvider];
  }

  function draw(seconds: number): boolean {
    traffic.step(seconds);
    pools = traffic.pools.map((pool) => ({ ...pool, waiting: [...pool.waiting], running: [...pool.running] }));
    dots = dotsOf(traffic);
    lit = traffic.pools.filter((pool) => traffic.isProviderLit(pool)).map((pool) => pool.name);
    if (traffic.isGatewayLit) lit = [...lit, 'gateway'];
    isPlaying = !traffic.isOver;
    return isPlaying;
  }

  function press(next: Day) {
    if (next === day && isPlaying) return;
    frames.stop();
    day = next;
    traffic = new Traffic(next);
    frames.start();
  }

  // The seats there are, and the ones a cut took away while their calls still run.
  function seatsOf({ seats, running }: Pool) {
    const many = Math.max(seats, running.length);
    return Array.from({ length: many }, (_, i) => ({ isTaken: i < running.length, isExtra: i >= seats }));
  }

  onMount(() => () => frames.stop());
</script>

<div class="gateway">
  <div class="sheet" style:--app="{edges.app}%" style:--in="{edges.gateIn}%" style:--out="{edges.gateOut}%" style:--provider="{edges.provider}%">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {#each APPS as { y } (y)}<line {...ends(edges.app, edges.gateIn, y)} />{/each}
      {#each PROVIDERS as { y } (y)}<line {...ends(edges.gateOut, edges.provider, y)} />{/each}
    </svg>

    {#each APPS as { name, about, y } (name)}
      <p class="node app" style={at(0, y)}><strong>{name}</strong><span>{about}</span></p>
    {/each}

    <section class={['gate', { open: isOpen, lit: lit.includes('gateway') && !isOpen }]}>
      {#if !isOpen}
        {#each lanes as { id, y, pool } (id)}
          <div class="pool" style:--row="{y}%">
            <h3>Waiting <span>{pool.waiting.length}</span></h3>
            <h3>Seats <span>{pool.seats}</span></h3>
            <div class="line">{#each pool.waiting as call (call)}<b></b>{/each}</div>
            <div class="seats">
              {#each seatsOf(pool) as { isTaken, isExtra }, i (i)}<b class={{ taken: isTaken, extra: isExtra }}></b>{/each}
            </div>
          </div>
        {/each}
      {/if}
    </section>

    {#each lanes as { id, name, y, pool } (id)}
      <div class={['node', 'provider', { lit: lit.includes(id) }]} style={at(edges.provider, y)}>
        <strong>{name}</strong>
        <span>Limit left {Math.round(shareLeft(pool) * 100)}%</span>
        <div class="left">
          <i style:width="{shareLeft(pool) * 100}%"></i>
          <em style:left="{CUT_BELOW * 100}%">÷2</em>
          <em style:left="{GROW_ABOVE * 100}%">+1</em>
        </div>
        <span class={{ bad: pool.refused > 0 }}>Refused {pool.refused}</span>
      </div>
    {/each}

    {#each dots as { key, along, row } (key)}<i class="dot" style={at(along, row)}></i>{/each}
  </div>

  <Runs runs={DAYS} pressed={isPlaying && day ? [day] : []} says={day?.says ?? ''} onpress={press} />
</div>

<style>
  .gateway {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 1rem;
    min-height: 0;
    padding: 0.25rem 2.25rem 1.75rem 2rem;
  }

  .gateway > :global(footer) {
    padding-left: 0;
  }

  .sheet {
    position: relative;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    stroke: var(--ink);
    stroke-width: var(--line);
  }

  line {
    vector-effect: non-scaling-stroke;
  }

  .node {
    position: absolute;
    display: grid;
    place-content: center;
    justify-items: center;
    height: 2.75rem;
    background: var(--page);
    border: var(--line) solid var(--ink);
    border-radius: 0.75rem;
    corner-shape: squircle;
    font-size: var(--size-small);
    line-height: 1.2;
    white-space: nowrap;
    translate: 0 -50%;
    transition:
      border-color 160ms,
      box-shadow 160ms;
  }

  .app {
    width: var(--app);
  }

  .node strong {
    font-weight: 600;
  }

  .node span {
    font-size: 0.75rem;
  }

  .provider {
    gap: 0.375rem;
    width: calc(100% - var(--provider));
    height: 8rem;
  }

  .left {
    position: relative;
    width: 7rem;
    height: 0.625rem;
    margin-bottom: 1.125rem;
    border: var(--line) solid var(--ink);
    border-radius: 0.25rem;
  }

  .left i {
    position: absolute;
    inset: 0 auto 0 0;
    background: var(--ink);
  }

  /* Below the first mark the seats are halved, above the second they may grow. */
  .left em {
    position: absolute;
    top: 100%;
    padding-top: 0.375rem;
    font-size: 0.6875rem;
    font-style: normal;
    line-height: 1;
    translate: -50%;
  }

  .left em::before {
    position: absolute;
    top: 0;
    left: 50%;
    height: 0.25rem;
    border-left: var(--line) solid var(--ink);
    content: '';
  }

  .bad {
    color: var(--red-text);
    font-weight: 600;
  }

  .gate {
    position: absolute;
    inset: 0 calc(100% - var(--out)) 0 var(--in);
    background: var(--shade);
    border: var(--line) solid var(--ink);
    border-radius: 1.5rem;
    corner-shape: squircle;
    transition:
      background 300ms,
      border-color 160ms,
      box-shadow 160ms;
  }

  .gate.open {
    background: var(--page);
    border-color: var(--quiet);
    border-style: dashed;
  }

  .pool {
    position: absolute;
    top: var(--row);
    inset-inline: 1.75rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto 6.25rem;
    gap: 0.625rem 2.5rem;
    translate: 0 -50%;
  }

  h3 {
    font-size: var(--size-small);
    font-weight: 600;
  }

  h3 span {
    color: var(--quiet);
    font-weight: 500;
  }

  .line,
  .seats {
    display: flex;
    flex-wrap: wrap;
    align-content: start;
  }

  .line {
    gap: 0.3125rem;
  }

  .line b {
    width: 0.4375rem;
    height: 0.4375rem;
    background: var(--ink);
    border-radius: 50%;
  }

  .seats {
    gap: 0.25rem;
  }

  .seats b {
    width: 0.8125rem;
    height: 0.8125rem;
    border: var(--line) solid var(--ink);
    border-radius: 0.25rem;
  }

  .seats .taken {
    background: var(--ink);
  }

  .seats .extra {
    background: var(--faint);
    border-color: var(--faint);
  }

  .dot {
    position: absolute;
    width: 0.6875rem;
    height: 0.6875rem;
    background: var(--red);
    border: 0.125rem solid var(--page);
    border-radius: 50%;
    translate: -50% -50%;
  }

  /* A call just got here. */
  .lit {
    border-color: var(--red);
    box-shadow: var(--lit);
  }
</style>
