<script lang="ts">
  import type { PlaceId } from '../places';

  let { id }: { id: PlaceId } = $props();

  // A spoken word, as sound.
  const WAVE = [18, 40, 28, 54, 36, 18];
</script>

<!-- What lies on each desk, cut out of it. Drawn on the same floor as the desks. -->
{#if id === 'pde'}
  <rect class="cut" x="490" y="318" width="140" height="46" rx="12" />
  <circle cx="518" cy="341" r="9" />
  <circle cx="560" cy="341" r="9" />
  <circle cx="602" cy="334" r="9" />
{:else if id === 'freelance'}
  <rect class="cut" x="450" y="416" width="48" height="48" rx="9" />
  <circle cx="474" cy="440" r="11" />
  <path class="cut" d="M457 482h34v58l-8.5-8-8.5 8-8.5-8-8.5 8z" />
{:else if id === 'anthology'}
  {#each WAVE as width, index (index)}
    <rect class="cut" x={646 - width / 2} y={427 + index * 18} {width} height="10" rx="5" />
  {/each}
{:else if id === 'anchorate'}
  <circle class="cut" cx="560" cy="74" r="10" />
  <rect class="cut" x="555" y="78" width="10" height="62" rx="4" />
  <rect class="cut" x="540" y="90" width="40" height="9" rx="4.5" />
  <path class="cut" d="M522 104l18 4c1 14 8 21 20 21s19-7 20-21l18-4c0 24-15 38-38 38s-38-14-38-38z" />
{:else if id === 'blinkadz'}
  <rect class="cut" x="112" y="447" width="68" height="44" rx="10" />
  <path d="M138 457l20 12-20 12z" />
  <rect class="cut" x="42" y="447" width="36" height="44" rx="6" />
{/if}

<style>
  .cut {
    fill: var(--ground);
  }
</style>
