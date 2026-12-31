<script lang="ts" generics="Run extends { name: string }">
  // What can be played on a diagram, and one line about what is playing.
  let { runs, pressed = [], says, onpress }: { runs: Run[]; pressed?: Run[]; says?: string; onpress: (run: Run) => void } = $props();
</script>

<footer>
  <div class="runs">
    {#each runs as run (run.name)}
      <button aria-pressed={pressed.includes(run)} onclick={() => onpress(run)}>{run.name}</button>
    {/each}
  </div>
  {#if says !== undefined}<p aria-live="polite" class="says">{says}</p>{/if}
</footer>

<style>
  footer {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding-left: 1.5rem;
  }

  .runs {
    display: flex;
    gap: 0.375rem;
  }

  button {
    padding: 0.25rem 0.625rem;
    border: var(--line) solid var(--ink);
    border-radius: 0.625rem;
    corner-shape: squircle;
    font-size: var(--size-small);
    font-weight: 600;
    transition:
      color var(--hover),
      background var(--hover),
      border-color var(--hover);
  }

  button[aria-pressed='true'] {
    color: var(--page);
    background: var(--ink);
  }

  @media (hover: hover) {
    button:hover {
      color: var(--on-red);
      background: var(--red);
      border-color: var(--red);
    }
  }

  .says {
    font-weight: 500;
    font-size: var(--size-small);
  }
</style>
