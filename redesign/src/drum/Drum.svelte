<script lang="ts">
  import { fade } from 'svelte/transition';
  import Doors from '../home/Doors.svelte';
  import { fadeAfter } from '../home/fadeAfter';
  import Links from '../home/Links.svelte';
  import Words from '../showcase/pde/Words.svelte';
  import DotsBox from '../site/DotsBox.svelte';
  import SongPlayer from '../site/SongPlayer.svelte';
  import Arrow from './Arrow.svelte';
  import Count from './Count.svelte';
  import { Facts } from './facts.svelte';
  import { isMe, pickedBy } from './names';
  import Wheel from './Wheel.svelte';

  // Home on a phone: one fact at a time, big, and a wheel of names at the thumb. Every name has the same
  // places for the same things, whatever it has to say, so nothing moves when another one comes: only
  // what stands in them comes and goes, and what comes waits for what goes.

  // The id of the job or project that is picked, from the address.
  let { open }: { open?: string } = $props();

  const item = $derived(pickedBy(open));

  // Another name starts at its first fact. Only About Me shows all it has at once.
  const facts = $derived(new Facts(item));
  const shown = $derived(isMe(item) ? item.points : [item.points[facts.at]]);
</script>

<div class="drum">
  <div class="stage">
    <DotsBox shown={`${item.id} ${facts.at}`}>
      <div class="heading"><h1>{item.name}</h1></div>
      <div class="words">
        {#each shown as text (text)}<Words {text} />{/each}
      </div>
    </DotsBox>
    {#if item.song}
      <div class="tune" in:fade={fadeAfter(300)} out:fade={fadeAfter(0)}><SongPlayer song={item.song} /></div>
    {/if}
    <footer>
      {#key item}
        {#if item.period}
          <p class="left" in:fade={fadeAfter(430)} out:fade={fadeAfter(0)}><span>{item.about}</span><span>{item.period}</span></p>
        {/if}
      {/key}
      <div class="left"><Doors {item} /></div>
      {#if isMe(item)}
        <div class="right" in:fade={fadeAfter(300)} out:fade={fadeAfter(0)}><Links /></div>
      {:else}
        <div class="count" in:fade={fadeAfter(300)} out:fade={fadeAfter(0)}><Count {facts} /></div>
        <div class="right" in:fade={fadeAfter(300)} out:fade={fadeAfter(0)}>
          <Arrow {facts} by={-1} />
          <Arrow {facts} by={1} />
        </div>
      {/if}
    </footer>
  </div>
  <Wheel picked={item} />
</div>

<style>
  :global(main:has(.drum)) {
    padding: 0;
  }

  .drum {
    --heading: var(--gold-text);
    --size-name: clamp(var(--size-text), 4.7vw, var(--size-lead));
    --size-fact: var(--size-name);
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    height: 100vh;
    height: 100svh;
    padding-bottom: var(--dock);
    overflow: clip;
  }

  .stage {
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    min-height: 0;
  }

  /* The box of the words is the page itself here, and a fact too long for its room scrolls in it. */
  .stage > :global(.box) {
    grid-area: 1 / 1;
    min-height: 0;
    padding: calc(var(--top) + 0.5rem) var(--side) 0;
    background: var(--page);
    border-radius: 0;
  }

  .stage :global(.inside) {
    padding-bottom: 0.75rem;
    overflow: hidden auto;
    mask: linear-gradient(#000 calc(100% - 0.75rem), transparent);
  }

  /* In the room under the words, which it does not take from them. */
  .tune {
    position: relative;
    grid-area: 1 / 1;
    align-self: end;
    padding: 0 var(--side) 1.25rem;
  }

  h1 {
    font-size: var(--size-name);
  }

  .words {
    display: grid;
    gap: 0.875rem;
    margin-top: 0.875rem;
  }

  .words :global(p) {
    font-size: var(--size-fact);
    line-height: 1.45;
    text-wrap: pretty;
  }

  /* Every place has its size, also with nothing in it. What goes and what comes share one. */
  footer {
    grid-area: 2 / 1;
    display: grid;
    grid-template: 'count count' 0.1875rem 'left right' 3rem / minmax(0, 1fr) auto;
    gap: 0.75rem;
    align-items: center;
    padding: 0 var(--side) 0.75rem;
  }

  .count {
    grid-area: count;
  }

  .left,
  .right {
    display: flex;
    gap: 0.375rem;
  }

  .left {
    grid-area: left;
  }

  .right {
    grid-area: right;
    justify-self: end;
  }

  p.left {
    flex-direction: column;
    gap: 0;
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.4;
  }

  @media (height < 44rem) {
    .drum {
      --size-fact: clamp(var(--size-text), 4.4vw, var(--size-read));
    }
  }

  @media (height < 38rem) {
    .drum {
      --size-fact: var(--size-text);
    }

    .tune {
      padding-bottom: 0.75rem;
    }

    /* The name of the song stands over its bars, beside the button. */
    .tune :global(.song) {
      grid-template: auto minmax(0, 1fr) / 3rem minmax(0, 1fr);
      row-gap: 0.25rem;
      height: 3rem;
    }

    .tune :global(.song p) {
      grid-area: 1 / 2;
      line-height: 1.2;
    }

    .tune :global(.song button) {
      grid-area: 1 / 1 / 3 / 2;
    }

    .stage > :global(.box) {
      padding-top: var(--top);
    }
  }

  @media (width < 22rem) {
    p.left {
      line-height: 1.2;
    }
  }

  /* Both sides have no room on one line, and the longest name takes two. */
  @media (width < 19rem) {
    .heading {
      min-height: 2.5rem;
    }

    footer {
      grid-template: 'count' 0.1875rem 'left' 3rem 'right' 3rem / minmax(0, 1fr);
      gap: 0.5rem;
    }
  }

  /* The smallest screens there are. The longest fact has to fit here too. */
  @media (width < 19rem) and (height < 38rem) {
    .drum {
      --size-fact: var(--size-small);
    }

    .words {
      margin-top: 0.625rem;
    }

    .tune {
      padding-bottom: 0.375rem;
    }

    .words :global(p) {
      line-height: 1.4;
    }

    .stage :global(.inside) {
      padding-bottom: 0.25rem;
      mask: none;
    }
  }

  /* On its side a phone has no room for a wheel under the words, so it stands beside them. */
  @media (height < 30rem) {
    .drum {
      grid-template: minmax(0, 1fr) / minmax(0, 4fr) minmax(0, 3fr);
    }
  }

  /* And lower still there is none for the song's bars, so its play button stands beside the one to GitHub. */
  @media (height < 24rem) {
    .tune {
      grid-row: 2;
      justify-self: start;
      margin-left: 6.375rem;
    }

    .tune :global(.song :is(p, .wave)) {
      display: none;
    }
  }
</style>
