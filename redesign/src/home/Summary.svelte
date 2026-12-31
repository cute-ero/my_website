<script lang="ts">
  import { fade } from 'svelte/transition';
  import { ABOUT_ME, QUICK_LINKS, type Item } from '../lib/glance';
  import DotsBox from '../site/DotsBox.svelte';
  import Rows from '../site/Rows.svelte';
  import SongPlayer from '../site/SongPlayer.svelte';
  import Doors from './Doors.svelte';
  import Facts from './Facts.svelte';
  import { fadeAfter } from './fadeAfter';
  import Links from './Links.svelte';

  // The job or project that was clicked, or nothing: then it is about me.
  let { item }: { item?: Item } = $props();
</script>

<DotsBox shown={item}>
  <Facts
    name={item?.name ?? 'About Me'}
    period={item?.period}
    points={item?.points ?? ABOUT_ME}
    isTitle={item?.id === 'breader'}
  />

  {#if !item}
    <div class="heading quick"><h2>Quick Links</h2></div>
    <Rows rows={QUICK_LINKS} />
  {/if}

  {#snippet footer()}
    {#if item?.song}<div class="song" transition:fade={fadeAfter(300)}><SongPlayer song={item.song} /></div>{/if}
    <footer>
      <Doors {item} />
      {#if !item}<div class="contact" transition:fade={fadeAfter(300)}><Links /></div>{/if}
    </footer>
  {/snippet}
</DotsBox>

<style>
  h2 {
    color: var(--heading, var(--ink));
    font-size: var(--size-lead);
  }

  /* More room between two sections than inside one. */
  .quick {
    margin-block: 3rem 1.75rem;
  }

  .quick + :global(ul) {
    --row-gap: 2rem;
  }

  .song {
    margin-bottom: 1.75rem;
  }

  footer {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    min-height: 2.75rem;
  }

  .contact {
    margin-left: auto;
  }
</style>
