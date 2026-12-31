<script lang="ts">
  let { names, open = $bindable() }: { names: string[]; open: string } = $props();

  const KEYS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

  let list: HTMLElement;

  // The arrow keys go from tab to tab, and around the ends.
  function move(event: KeyboardEvent) {
    const by = KEYS[event.key];
    if (!by) return;
    const next = (names.indexOf(open) + by + names.length) % names.length;
    open = names[next];
    list.querySelectorAll('button')[next].focus();
  }
</script>

<div class="tabs" role="tablist" tabindex="-1" bind:this={list} onkeydown={move}>
  {#each names as name (name)}
    <button role="tab" aria-selected={name === open} tabindex={name === open ? 0 : -1} onclick={() => (open = name)}>
      {name}
    </button>
  {/each}
</div>

<style>
  .tabs {
    display: flex;
    gap: 1.5rem;
  }

  button {
    padding-block: 0.375rem;
    font-weight: 500;
    transition: color var(--hover);
  }

  button[aria-selected='true'] {
    color: var(--red-text);
  }

  @media (hover: hover) {
    button:hover {
      color: var(--red-text);
    }
  }
</style>
