<script lang="ts">
  import { INTRO, SCHEDULER, WELGA } from './feats';
  import Memory from './Memory.svelte';
  import Welga from './Welga.svelte';
  import Words from './Words.svelte';
</script>

<div class="overview">
  <section class="intro"><Words text={INTRO} /></section>

  <section>
    <h2 class="heading">Welga</h2>
    <Words text={WELGA} />
    <Welga />
  </section>

  <section>
    <h2 class="heading">PDF Scheduler</h2>
    <Words text={SCHEDULER} />
    <Memory />
  </section>
</div>

<style>
  .overview {
    display: grid;
    grid-template-columns: 0.72fr 1fr 1fr;
    grid-template-rows: auto auto minmax(0, 1fr) auto;
    gap: 1rem 3.25rem;
    min-height: 0;
    padding: 0.75rem 2.25rem 1.75rem 2rem;
  }

  /* The columns share their rows, so both pictures start on the same line. */
  section {
    display: grid;
    grid-row: 1 / -1;
    grid-template-rows: subgrid;
    min-height: 0;
  }

  .intro {
    display: block;
  }

  section > :global(footer) {
    padding-left: 0;
  }

  .intro > :global(p) {
    font-size: var(--size-text);
    line-height: 1.65;
  }

  h2 {
    font-size: var(--size-text);
    font-weight: 600;
  }
</style>
