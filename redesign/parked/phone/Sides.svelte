<script lang="ts">
  import Doors from '../../src/home/Doors.svelte';
  import Drum from './Drum.svelte';
  import Step from './Step.svelte';
  import Ticks from './Ticks.svelte';

  // Back and next at both ends of the picked name: the wheel goes up and down, its facts left and right.
</script>

<Drum>
  {#snippet foot(facts)}
    <div class="row">
      <Ticks {facts} />
      <div class="doors"><Doors item={facts.item} /></div>
    </div>
  {/snippet}
  {#snippet sides(facts)}
    <Step {facts} by={-1} />
    <Step {facts} by={1} />
  {/snippet}
</Drum>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.625rem 1rem;
    align-items: center;
    min-height: 3rem;
  }

  .row > :global(.ticks) {
    flex-basis: 4rem;
  }

  .doors {
    display: flex;
    gap: 0.5rem;
  }

  .doors:not(:has(*)) {
    display: none;
  }
</style>
