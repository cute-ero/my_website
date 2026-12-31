<script lang="ts">
  import Gateway from './pde/Gateway.svelte';
  import Harness from './pde/Harness.svelte';
  import Overview from './pde/Overview.svelte';
  import Window from './Window.svelte';

  const tabs = ['Overview', 'Harness & CNC', 'LLM Gateway'];
  let tab = $state(tabs[0]);
</script>

<!-- The work at Precision Design & Engineering. -->
<Window name="Precision Design & Engineering" {tabs} bind:open={tab}>
  {#if tab === tabs[0]}
    <Overview />
  {:else if tab === tabs[1]}
    <Harness />
  {:else}
    <Gateway />
  {/if}
</Window>
