<script lang="ts">
  import Doors from '../../src/home/Doors.svelte';
  import Drum from './Drum.svelte';
  import Step from './Step.svelte';
  import Ticks from './Ticks.svelte';

  // Back and next side by side, under the right thumb.
</script>

<Drum>
  {#snippet foot(facts)}
    <Ticks {facts} />
    <div class="row">
      <div class="doors"><Doors item={facts.item} /></div>
      <div class="steps">
        <Step {facts} by={-1} />
        <Step {facts} by={1} />
      </div>
    </div>
  {/snippet}
</Drum>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
    justify-content: space-between;
    margin-top: 0.75rem;
  }

  .doors,
  .steps {
    display: flex;
    gap: 0.375rem;
    align-items: center;
  }

  /* Alone on its line too, it stays at the right. */
  .steps {
    margin-left: auto;
  }
</style>
