<script lang="ts">
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';

  // A wheel of names under the thumb. The one in the middle is picked, while it is still rolling.
  interface Props {
    names: { id: string; name: string }[];
    at: number;
    label: string;
    // Long names, like titles, are a little smaller, so they fit on two lines.
    isLong?: boolean;
  }

  let { names, at = $bindable(), label, isLong = false }: Props = $props();

  let list: HTMLElement;
  let height = $state(48);
  // Where the wheel stands, also between two names.
  let place = $state(at);

  function onscroll() {
    place = list.scrollTop / height;
    const next = Math.min(names.length - 1, Math.max(0, Math.round(place)));
    if (next !== at) at = next;
  }

  function rollTo(i: number) {
    list.scrollTo({ top: i * height, behavior: prefersReducedMotion.current ? 'instant' : 'smooth' });
  }

  onMount(() => {
    height = (list.children[0] as HTMLElement).offsetHeight;
    list.scrollTo({ top: at * height, behavior: 'instant' });
  });
</script>

<div class={['wheel', { isLong }]}>
  <ul bind:this={list} {onscroll} aria-label={label} style:--at={place}>
    {#each names as { id, name }, i (id)}
      <li style:--i={i}>
        <button onclick={() => rollTo(i)} aria-current={i === at ? 'true' : undefined}><span>{name}</span></button>
      </li>
    {/each}
  </ul>
</div>

<style>
  .wheel {
    --row: 3rem;
    --rows: 5;
    position: relative;
    height: calc(var(--row) * var(--rows));
  }

  /* What is picked stands on the shade every box here has. */
  .wheel::before {
    position: absolute;
    top: calc(var(--row) * (var(--rows) - 1) / 2);
    right: var(--gutter);
    left: var(--gutter);
    height: var(--row);
    background: var(--shade);
    border-radius: 0.9375rem;
    corner-shape: squircle;
    content: '';
  }

  ul {
    position: relative;
    height: 100%;
    padding-block: calc(var(--row) * (var(--rows) - 1) / 2);
    overflow: hidden auto;
    overscroll-behavior: contain;
    scroll-snap-type: y mandatory;
    scrollbar-width: none;
  }

  li {
    --off: max(var(--i) - var(--at), var(--at) - var(--i));
    height: var(--row);
    scroll-snap-align: center;
    opacity: calc(1 - 0.32 * var(--off));
  }

  button {
    display: grid;
    align-items: center;
    width: 100%;
    height: 100%;
    padding-inline: calc(var(--side) + 0.75rem);
    font-size: clamp(0.8125rem, 4.4vw, var(--size-read));
    font-weight: 600;
    line-height: 1.2;
  }

  .isLong button {
    font-size: clamp(0.8125rem, 3.85vw, var(--size-text));
  }

  button:focus-visible {
    outline-offset: -0.375rem;
  }

  span {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  [aria-current] {
    color: var(--red-text);
  }

  @media (height < 40rem) {
    .wheel {
      --rows: 3;
    }
  }
</style>
