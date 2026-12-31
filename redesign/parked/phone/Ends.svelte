<script lang="ts">
  import Doors from '../../src/home/Doors.svelte';
  import Drum from './Drum.svelte';
  import Step from './Step.svelte';
  import Ticks from './Ticks.svelte';

  // Back and next in words, at both ends of a line across the screen, as under the page of a book.
</script>

<Drum>
  {#snippet foot(facts)}
    <div class="doors"><Doors item={facts.item} /></div>
    <div class="row">
      <Step {facts} by={-1}><span>&lt; back</span></Step>
      <Ticks {facts} />
      <Step {facts} by={1}><span>next &gt;</span></Step>
    </div>
  {/snippet}
</Drum>

<style>
  .doors {
    display: flex;
    gap: 0.5rem;
  }

  .row {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin-top: 0.75rem;
  }

  span {
    padding-inline: 1rem;
  }

  @media (width < 20rem) {
    .row {
      gap: 0.5rem;
    }

    span {
      padding-inline: 0.75rem;
    }
  }
</style>
