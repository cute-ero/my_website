<script lang="ts">
  import { quadInOut } from 'svelte/easing';
  import { prefersReducedMotion, Tween } from 'svelte/motion';
  import { placeOf } from '../places';
  import type { PlaceId } from '../places';
  import Words from '../Words.svelte';
  import { deskOf, DESKS, FLOOR } from './desks';
  import OnDesk from './OnDesk.svelte';
  import Person from './Person.svelte';
  import { reroute, standing } from './walk';

  const WALK = 900;

  let picked = $state<PlaceId>('pde');
  const desk = $derived(deskOf(picked));

  let route = $state.raw(deskOf('pde').wayIn);
  const walked = new Tween(1, { easing: quadInOut });
  const here = $derived(standing(route, walked.current).here);

  function sitAt(id: PlaceId) {
    const next = deskOf(id);
    const sameChair = next.wayIn === desk.wayIn;
    picked = id;
    if (sameChair) return;
    route = reroute(route, walked.current, next.wayIn);
    walked.set(0, { duration: 0 });
    if (prefersReducedMotion.current) walked.set(1, { duration: 0 });
    else walked.set(1, { duration: WALK });
  }

  function across(x: number) {
    return `${(x / FLOOR.width) * 100}%`;
  }

  function down(y: number) {
    return `${(y / FLOOR.height) * 100}%`;
  }
</script>

<div class="floor" style:aspect-ratio="{FLOOR.width} / {FLOOR.height}">
  {#each DESKS as { id, box, tops, his, others } (id)}
    <button
      aria-label={placeOf(id).company}
      aria-pressed={picked === id}
      style:left={across(box.x)}
      style:top={down(box.y)}
      style:width={across(box.width)}
      style:height={down(box.height)}
      onclick={() => sitAt(id)}
    >
      <svg viewBox="{box.x} {box.y} {box.width} {box.height}">
        {#each tops as top (`${top.x} ${top.y}`)}
          <rect x={top.x} y={top.y} width={top.width} height={top.height} rx={Math.min(9, top.height / 2)} />
        {/each}
        {#each others as other (`${other.x} ${other.y}`)}
          <g transform="translate({other.x} {other.y}) rotate({other.facing}) scale(0.88)"><Person /></g>
        {/each}
        <circle cx={his.x} cy={his.y} r="15" />
        <OnDesk {id} />
      </svg>
    </button>
  {/each}

  <!-- This is him, from above, both hands on the desk. -->
  <svg
    class="me"
    viewBox="-45 -45 90 90"
    style:left={across(here.x)}
    style:top={down(here.y)}
    style:--facing="{desk.his.facing}deg"
  >
    <circle class="gap" r="18" />
    <rect x="-28" y="-40" width="10" height="53" rx="5" />
    <rect x="18" y="-40" width="10" height="53" rx="5" />
    <Person />
  </svg>
</div>

<div class="side"><Words place={placeOf(picked)} /></div>

<style>
  .floor,
  .side {
    --margin: 56px;
  }

  .floor {
    position: absolute;
    top: var(--margin);
    left: var(--margin);
    width: min(48cqw, (100cqh - 280px) * 1.277);
  }

  button {
    position: absolute;
  }

  button svg {
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: var(--words);
    transition: fill var(--hover);
  }

  button:hover svg {
    fill: var(--quiet);
  }

  .me {
    position: absolute;
    width: calc(90 / 710 * 100%);
    fill: var(--accent);
    transform: translate(-50%, -50%) rotate(var(--facing));
    pointer-events: none;
    transition: transform 560ms var(--ease-move);
  }

  /* Hides the empty chair under him. */
  .gap {
    fill: var(--ground);
  }

  .side {
    --title: min(4.6cqh, 2.3cqw);
    position: absolute;
    top: var(--margin);
    right: var(--space-12);
    bottom: var(--margin);
    width: 36%;
  }
</style>
