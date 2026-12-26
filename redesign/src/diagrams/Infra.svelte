<script lang="ts">
  import { kindOf, pathOf, SERVERS, type Ask, type ServerName } from './asks';
  import { BREADER_PLAN } from './breaderPlan';
  import Diagram from './Diagram.svelte';
  import type { Run } from './plans';

  // `off` is which servers the pressed button turned off, for the phone to feel too. `isPhoneLit` is
  // whether something just reached the phone.
  let { off = $bindable(), isPhoneLit = $bindable() }: { off: ServerName[]; isPhoneLit: boolean } = $props();

  let diagram: Diagram;
  let run = $state.raw<Run>();

  $effect(() => {
    off = SERVERS.filter((server) => run?.off?.includes(server));
  });

  // What the phone really asks for travels on the map as it is asked.
  export function show(ask: Ask) {
    const kind = kindOf(ask);
    const path = pathOf(ask);
    if (kind && path) diagram.send(kind, path);
  }
</script>

<Diagram bind:this={diagram} bind:run bind:isBesideLit={isPhoneLit} plan={BREADER_PLAN} />
