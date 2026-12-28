<script lang="ts">
  import { arrive, leave } from '../lib/turns';
  import Code from './Code.svelte';
  import Corners from './Corners.svelte';
  import Diagram from './Diagram.svelte';
  import Figure from './Figure.svelte';
  import type { Project, View } from './pieces';
  import Screens from './Screens.svelte';
  import Song from './Song.svelte';

  let { project, view }: { project: Project; view: View } = $props();

  let playing = $state(false);

  const lays = $derived((playing && view.scene.playing) || view.scene.lays);
  const isPicture = $derived(view === project.views[0]);

  // The pieces land first. What lies on top of them comes after.
  const AFTER_PIECES = 620;
</script>

<div class="stage">
  <div class="table">
    <Figure {lays} planned={view.scene.planned} />
    {#key view}
      <div class="over" in:arrive={{ wait: AFTER_PIECES }} out:leave>
        {#if view.scene.names}<Diagram scene={view.scene} />{/if}
        {#if view.scene.corners}<Corners scene={view.scene} />{/if}
        {#if view.scene.screens}<Screens screens={view.scene.screens} />{/if}
        {#if view.scene.code}<Code code={view.scene.code} />{/if}
        {#if view.scene.playing}<Song bind:playing />{/if}
      </div>
    {/key}
    {#if isPicture}
      <a class="open" href={project.links[0].href} target="_blank" rel="noreferrer" aria-label="Open {project.name}"></a>
    {/if}
  </div>
</div>

<style>
  .stage {
    display: grid;
    place-items: center;
    height: 100%;
    container-type: size;
  }

  /* As big as the room allows, and always four by three. */
  .table {
    position: relative;
    width: min(100cqw, 100cqh * 4 / 3);
    container-type: inline-size;
  }

  .over {
    position: absolute;
    inset: 0;
    z-index: 1;
    container-type: inline-size;
  }

  .open {
    position: absolute;
    inset: 0;
    z-index: 2;
  }
</style>
