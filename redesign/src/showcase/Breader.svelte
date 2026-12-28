<script lang="ts" module>
  let wasStarted = false;
</script>

<script lang="ts">
  import Infra from '../diagrams/Infra.svelte';
  import type { ServerName } from '../diagrams/asks';
  import { afterTurn } from '../lib/turn';
  import Go from '../site/Go.svelte';
  import BreaderApp from './BreaderApp.svelte';
  import { SCREEN_OF_LAPTOP, SCREEN_OF_PHONE } from './screens';
  import Tabs from './Tabs.svelte';
  import Window from './Window.svelte';

  const DESKTOP = 'Desktop';
  const MOBILE = 'Mobile & Infra';

  let tab = $state(DESKTOP);
  let off = $state<ServerName[]>([]);
  let infra = $state<Infra>();
  let isPhoneLit = $state(false);

  // The first time, the app takes a moment to start, and a page that is turning would stand still.
  const start = wasStarted ? undefined : afterTurn();
  wasStarted = true;
</script>

<Window>
  <div class="inside">
    <header>
      <h1>Breader</h1>
      <Tabs names={[DESKTOP, MOBILE]} bind:open={tab} />
      <Go href="https://breader.site" name="Open Breader" />
    </header>

    {#if tab === DESKTOP}
      {#await start then}
        <BreaderApp screenWidth={SCREEN_OF_LAPTOP} />
      {/await}
    {:else}
      <div class="mobile">
        <div class={['phone', { lit: isPhoneLit }]}><BreaderApp screenWidth={SCREEN_OF_PHONE} {off} onask={(ask) => infra?.show(ask)} /></div>
        <Infra bind:this={infra} bind:off bind:isPhoneLit />
      </div>
    {/if}
  </div>
</Window>

<style>
  .inside {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    min-height: 0;
  }

  /* The app goes to the window's own edge, and takes its corners. */
  .inside > :global(.screen) {
    border-radius: 0 0 2rem 2rem;
    corner-shape: squircle;
  }

  header {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 1rem 1.75rem 0.75rem 2rem;
  }

  header > :global(:last-child) {
    justify-self: end;
  }

  h1 {
    justify-self: start;
    font-size: var(--size-title);
    letter-spacing: -0.03em;
  }

  .mobile {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    min-height: 0;
    padding: 0 2rem 1.75rem 2.5rem;
  }

  .phone {
    display: grid;
    aspect-ratio: 0.52;
    padding: 0.375rem;
    border: var(--line) solid var(--ink);
    border-radius: 2rem;
    corner-shape: squircle;
    overflow: hidden;
    transition:
      border-color 160ms,
      box-shadow 160ms;
  }

  .phone.lit {
    border-color: var(--red);
    box-shadow: var(--lit);
  }

  .phone > :global(.screen) {
    border-radius: 1.625rem;
    corner-shape: squircle;
  }
</style>
