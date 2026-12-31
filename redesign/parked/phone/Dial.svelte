<script lang="ts">
  import Doors from '../../src/home/Doors.svelte';
  import Words from '../../src/showcase/pde/Words.svelte';
  import { partsOf } from '../../src/lib/keyWords';
  import { route } from '../shared/route.svelte';
  import Names from './Names.svelte';
  import Stage from './Stage.svelte';
  import { pickedAt, Wheel } from './wheel.svelte';

  // Only the key words, all at once. A tap on one brings its whole sentence.
  const item = $derived(pickedAt(route.place.item));
  const dial = new Wheel(pickedAt(route.place.item));
  $effect(() => dial.turnTo(item));

  // The name of a song, which is small.
  const SMALL = 'jellybean';

  /** The first key words of a point, which stand alone here. */
  function keyOf(point: string): string {
    const { text } = partsOf(point).find(({ isKey }) => isKey)!;
    if (text === SMALL) return text;
    return text[0].toUpperCase() + text.slice(1);
  }

  let last = $state.raw<{ id: string; point?: string }>({ id: '' });
  const open = $derived(last.id === item.id ? last.point : undefined);
</script>

<Stage {item} shown={`${item.id} ${open}`}>
  {#if open}
    <Words text={open} />
  {:else}
    <ul class="keys">
      {#each item.points as point (point)}
        <li><button onclick={() => (last = { id: item.id, point })}>{keyOf(point)}</button></li>
      {/each}
    </ul>
  {/if}
  {#snippet foot()}
    {#if open}<button class="back" onclick={() => (last = { id: item.id })}>&lt; back</button>{/if}
  {/snippet}
  {#snippet wheel()}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="wheel" onpointerdown={dial.down} onpointermove={dial.move} onpointerup={dial.release} onpointercancel={dial.release} onclickcapture={dial.click}>
      <Names wheel={dial} picked={item} />
      <div class="doors"><Doors {item} /></div>
    </div>
  {/snippet}
</Stage>

<style>
  .keys {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1.25rem;
    margin-top: -0.375rem;
  }

  .keys button {
    min-height: 2.375rem;
    font-size: clamp(var(--size-text), 4.7vw, var(--size-lead));
    font-weight: 600;
    line-height: 1.3;
    text-decoration: underline;
    text-decoration-color: var(--faint);
    text-decoration-thickness: 0.125rem;
    text-underline-offset: 0.3125rem;
  }

  .back {
    padding: 0.875rem 1rem 0.875rem 0;
    color: var(--quiet);
  }

  /* A round wheel, half out of the screen, with the names on its spokes. The ones at the ends roll out of sight. */
  .wheel {
    --hub: -6.5rem;
    --rim: 9rem;
    position: relative;
    height: 15rem;
    overflow: clip;
    mask: linear-gradient(transparent, #000 2rem calc(100% - 2rem), transparent);
    touch-action: none;
  }

  .wheel::before {
    position: absolute;
    top: calc(50% - var(--rim));
    left: calc(var(--hub) - var(--rim));
    width: calc(var(--rim) * 2);
    aspect-ratio: 1;
    background: var(--shade);
    border-radius: 50%;
    content: '';
  }

  .wheel :global(li) {
    position: absolute;
    top: calc(50% - 1.5rem);
    left: var(--hub);
    padding-left: calc(var(--rim) + 0.875rem);
    rotate: calc(var(--off) * 14deg);
    transform-origin: 0 50%;
  }

  .wheel :global(a) {
    max-width: 11.5rem;
  }

  @media (height < 38rem) {
    .wheel {
      height: 12.5rem;
    }

    .keys button {
      min-height: 2rem;
      font-size: var(--size-text);
    }
  }

  /* Beside the words its left edge is not the edge of the screen. */
  @media (height < 30rem) {
    .wheel::before {
      display: none;
    }
  }

  /* The buttons need their room on the smallest screens. */
  @media (width < 20rem) {
    .wheel :global(a) {
      max-width: 6.5rem;
    }
  }

  /* In the room beside the names. */
  .doors {
    position: absolute;
    right: var(--side);
    bottom: 2rem;
    display: grid;
    gap: 0.625rem;
  }

  .wheel .doors :global(a) {
    max-width: none;
  }
</style>
