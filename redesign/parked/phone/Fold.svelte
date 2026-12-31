<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cubicInOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import { slide } from 'svelte/transition';

  // A name that opens right where it is touched. Nothing over it moves.
  let { name, text, children }: { name: string; text?: string; children: Snippet } = $props();

  let isOpen = $state(false);
  const duration = $derived(prefersReducedMotion.current ? 0 : 320);
</script>

<li class={{ isOpen }}>
  <button onclick={() => (isOpen = !isOpen)} aria-expanded={isOpen}>
    <strong>{name}</strong>
    {#if text}<span>{text}</span>{/if}
  </button>
  {#if isOpen}<div transition:slide={{ duration, easing: cubicInOut }}><div class="words">{@render children()}</div></div>{/if}
</li>

<style>
  button {
    display: grid;
    align-content: center;
    gap: 0.125rem;
    width: 100%;
    min-height: 3.5rem;
    padding-block: 0.75rem;
  }

  strong {
    font-size: var(--size-read);
    font-weight: 600;
    line-height: 1.35;
    text-wrap: balance;
    transition: color var(--hover);
  }

  span {
    color: var(--quiet);
    font-size: 0.875rem;
    text-wrap: balance;
  }

  .isOpen strong {
    color: var(--open, var(--red-text));
  }

  .words {
    padding-block: 0.25rem 1.75rem;
  }
</style>
