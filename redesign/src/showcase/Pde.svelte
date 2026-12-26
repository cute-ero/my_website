<script lang="ts">
  import Gateway from './pde/Gateway.svelte';
  import Harness from './pde/Harness.svelte';
  import Overview from './pde/Overview.svelte';
  import Tabs from './Tabs.svelte';
  import Window from './Window.svelte';

  const OVERVIEW = 'Overview';
  const HARNESS = 'Harness & CNC';
  const GATEWAY = 'LLM Gateway';

  let tab = $state(OVERVIEW);
</script>

<!-- The work at Precision Design & Engineering. -->
<Window>
  <div class="inside">
    <header>
      <h1>Precision Design & Engineering</h1>
      <Tabs names={[OVERVIEW, HARNESS, GATEWAY]} bind:open={tab} />
    </header>

    {#if tab === OVERVIEW}
      <Overview />
    {:else if tab === HARNESS}
      <Harness />
    {:else}
      <Gateway />
    {/if}
  </div>
</Window>

<style>
  .inside {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    min-height: 0;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 4.25rem;
    padding: 1rem 2.25rem 0.75rem 2rem;
  }

  h1 {
    font-size: var(--size-title);
    letter-spacing: -0.03em;
  }
</style>
