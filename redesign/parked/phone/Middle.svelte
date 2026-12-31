<script lang="ts">
  import Doors from '../../src/home/Doors.svelte';
  import Words from '../../src/showcase/pde/Words.svelte';
  import DotsBox from '../../src/site/DotsBox.svelte';
  import Contacts from '../shared/Contacts.svelte';
  import { route } from '../shared/route.svelte';
  import Names from './Names.svelte';
  import { ME, pickedAt, Wheel } from './wheel.svelte';

  // The whole screen is the wheel, and it is open in the middle: a tapped name rolls there and has all
  // its facts under it.
  const item = $derived(pickedAt(route.place.item));
  const wheel = new Wheel(pickedAt(route.place.item));
  $effect(() => wheel.turnTo(item));
</script>

<main class="phone">
  <div class="wheel">
    <div class="open">
      <DotsBox shown={item}>
        {#if item.period}<p class="role">{item.about}<br />{item.period}</p>{/if}
        <ul class={{ few: item === ME }}>
          {#each item.points as text (text)}<li><Words {text} /></li>{/each}
        </ul>
        {#snippet footer()}
          <footer>{#if item === ME}<Contacts />{:else}<Doors {item} />{/if}</footer>
        {/snippet}
      </DotsBox>
    </div>
    <div class="names"><Names {wheel} picked={item} /></div>
  </div>
</main>

<style>
  main {
    height: 100vh;
    height: 100svh;
    padding: var(--top) 0 var(--dock);
  }

  /* What is closed of it, over and under the open middle, is round: the further a name, the flatter it is. */
  .wheel {
    --row: 3rem;
    --edge: 5rem;
    --turn-of-one: 22deg;
    --round: 7.25rem;
    position: relative;
    height: 100%;
    container-type: size;
  }

  .open {
    position: absolute;
    inset: var(--edge) var(--gutter);
    display: grid;
  }

  .open > :global(.box) {
    align-content: stretch;
    min-height: 0;
    padding: var(--row) 1.25rem 0;
  }

  .open :global(.inside) {
    min-height: 0;
    padding-bottom: 1.5rem;
    overflow: hidden auto;
    mask: linear-gradient(#000 calc(100% - 1.5rem), transparent);
  }

  .names :global(li) {
    --angle: calc(var(--off) * var(--turn-of-one));
    /* The way through the open middle, from its first row to its last. */
    --through: calc(clamp(0, var(--off), 1) * (100cqh - var(--edge) * 2 - var(--row)));
    position: absolute;
    top: var(--edge);
    left: calc(var(--gutter) + 1.25rem);
    max-width: calc(100% - var(--gutter) * 2 - 2.5rem);
    scale: 1 max(0, cos(var(--angle)));
    translate: 0 calc(var(--through) + sin(var(--angle)) * var(--round));
  }

  .names :global(a[aria-current]) {
    color: var(--gold-text);
  }

  .role {
    padding-bottom: 0.875rem;
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.5;
  }

  ul {
    display: grid;
    gap: 0.875rem;
  }

  li :global(p) {
    font-size: var(--size-text);
    line-height: 1.45;
    text-wrap: pretty;
  }

  /* So few words may be big. */
  .few :global(p) {
    font-size: min(var(--size-title), 5.8vw);
  }

  footer {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    min-height: 1.25rem;
  }

  footer:has(> :global(*)) {
    min-height: 4.25rem;
  }

  footer > :global(ul) {
    flex: 1;
  }

  /* One name over the middle and one under it. */
  @media (height < 30rem) {
    .wheel {
      --edge: 2.75rem;
      --turn-of-one: 45deg;
      --round: 4rem;
    }

    .few :global(p) {
      font-size: var(--size-text);
    }
  }
</style>
