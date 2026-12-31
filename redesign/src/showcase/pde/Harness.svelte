<script lang="ts">
  import { CNC_PLAN } from '../../diagrams/cncPlan';
  import Diagram from '../../diagrams/Diagram.svelte';
  import type { Run } from '../../diagrams/plans';
  import type { Look } from './part';
  import Sheet from './Sheet.svelte';

  let look = $state<Look>('plain');
  let run = $state.raw<Run>();
  let isSheetLit = $state(false);
</script>

<div class="harness">
  <Sheet {look} isLit={isSheetLit} />
  <Diagram plan={CNC_PLAN} bind:run bind:isBesideLit={isSheetLit} onshow={(next) => (look = next as Look)} />
</div>

<style>
  .harness {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    min-height: 0;
    padding: 0 2rem 1.75rem 2.5rem;
  }
</style>
