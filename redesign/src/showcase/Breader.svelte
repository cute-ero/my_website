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
  import Window from './Window.svelte';

  const tabs = ['Desktop', 'Mobile & Infra'];
  let tab = $state(tabs[0]);

  let off = $state<ServerName[]>([]);
  let infra = $state<Infra>();
  let isPhoneLit = $state(false);

  // The first time, the app takes a moment to start, and a page that is turning would stand still.
  const start = wasStarted ? undefined : afterTurn();
  wasStarted = true;
</script>

<Window name="Breader" {tabs} bind:open={tab}>
  {#if tab === tabs[0]}
    <div class="app">
      {#await start then}
        <BreaderApp screenWidth={SCREEN_OF_LAPTOP} />
      {/await}
    </div>
  {:else}
    <div class="mobile">
      <div class={['phone', { lit: isPhoneLit }]}><BreaderApp screenWidth={SCREEN_OF_PHONE} {off} onask={(ask) => infra?.show(ask)} /></div>
      <Infra bind:this={infra} bind:off bind:isPhoneLit />
    </div>
  {/if}

  {#snippet foot()}<Go href="https://breader.site" name="Open Breader" />{/snippet}
</Window>

<style>
  .app {
    display: grid;
    min-height: 0;
  }

  .mobile {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    min-height: 0;
    padding: 0 2rem 0.625rem 2.5rem;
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
