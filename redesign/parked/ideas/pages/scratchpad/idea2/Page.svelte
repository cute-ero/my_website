<script lang="ts">
  import { tick } from 'svelte';
  import { NOTES } from '../../../lib/notes';
  import { arrive, leave } from '../../../lib/turns';
  import NoteView from '../NoteView.svelte';
  import { titleOf } from '../titleOf';
  import { tearOf } from './tear';

  // The flyer always has one tab torn off: that is the note on the poster.
  let taken = $state(0);
  let reader: HTMLElement | undefined = $state();

  const note = $derived(NOTES[taken]);

  async function take(index: number) {
    taken = index;
    await tick();
    reader?.focus({ preventScroll: true });
  }
</script>

<article class="flyer" data-ground="gold">
  <div class="poster" data-ground="white">
    {#key note}
      <div class="note" in:arrive={{ wait: 160 }} out:leave>
        <NoteView {note} bind:reader />
      </div>
    {/key}
  </div>

  <ul class="tabs">
    {#each NOTES as tab, index (tab.id)}
      <li style:--tab-edge={tearOf(index).tab} style:--stub-edge={tearOf(index).stub}>
        <span class="stub" data-ground="white"></span>
        <button class="tab" data-ground="white" disabled={index === taken} onclick={() => take(index)}>
          <span>{titleOf(tab)}</span>
        </button>
      </li>
    {/each}
  </ul>
</article>

<style>
  .flyer {
    --tab: 176px;
    --cut: var(--space-2);
    --line: 6px;
    display: grid;
    grid-template-rows: minmax(0, 1fr) var(--tab);
    height: 100%;
    overflow: hidden;
  }

  .poster {
    position: relative;
  }

  /* The line where the tabs come off. */
  .poster::after {
    content: '';
    position: absolute;
    inset: auto 0 calc(var(--line) / -2);
    height: var(--line);
    background: repeating-linear-gradient(90deg, var(--gold) 0 12px, transparent 12px 24px);
  }

  .note {
    position: absolute;
    inset: 0;
  }

  .tabs {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: var(--cut);
  }

  li {
    position: relative;
  }

  /* What stays on the poster when a tab is gone. */
  .stub {
    position: absolute;
    inset: -1px 0 auto;
    height: var(--space-4);
    clip-path: var(--stub-edge);
  }

  .tab {
    position: absolute;
    inset: 0;
    display: grid;
    align-content: start;
    padding: var(--space-6) var(--space-3) 0;
    clip-path: var(--tab-edge);
    color: var(--quiet);
    line-height: 1.25;
    transition:
      transform 560ms var(--ease-move),
      color var(--hover);
  }

  .tab:hover {
    color: var(--accent);
  }

  .tab:disabled {
    transform: translateY(110%) rotate(6deg);
    cursor: default;
  }

  .tab:focus-visible {
    outline: none;
  }

  .tab:focus-visible span {
    outline: var(--ring) solid currentColor;
    outline-offset: var(--space-1);
    border-radius: var(--corner-sm);
  }
</style>
