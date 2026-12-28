<script lang="ts">
  import { PAGES } from './lib/place';
  import type { Page } from './lib/place';

  let { page }: { page: Page } = $props();
</script>

<!-- The links are only words. On home each one is the title of its sheet. Away from home the
     same words fly down and line up under the sheets. -->
<nav aria-label="Main">
  {#each PAGES as name (name)}
    <a
      class={['display', name]}
      href="#{name}"
      aria-current={page === name ? 'page' : undefined}
      tabindex={page === 'home' && name === 'home' ? -1 : undefined}>{name}</a
    >
  {/each}
</nav>

<style>
  a {
    position: absolute;
    top: calc(var(--top) + var(--y));
    left: calc(var(--left) + var(--x));
    border-bottom: calc(var(--ring) * 2) solid transparent;
    font-size: var(--size-title);
    line-height: 1.2;
    transform-origin: 0 0;
    transition:
      top var(--move) var(--ease-move),
      left var(--move) var(--ease-move),
      translate var(--move) var(--ease-move),
      scale var(--move) var(--ease-move),
      color 160ms 200ms,
      opacity var(--hover),
      border-color var(--hover);
  }

  a:hover {
    border-color: currentColor;
  }

  .experience {
    --x: calc(var(--wide) - var(--side) + var(--space-8));
    --y: var(--space-6);
    --place: -0.5;
  }

  .projects {
    --x: var(--pad);
    --y: calc(var(--row) - 62px);
    --place: 0.5;
    color: var(--ink);
  }

  .scratchpad {
    --x: calc(var(--wide) - var(--side) + var(--space-8));
    --y: calc(var(--red-home) + var(--gap) + var(--space-6));
    --place: 1.5;
    color: var(--ink);
  }

  .home {
    --place: -1.37;
  }

  /* Half the size, so the words are drawn once and only scaled. */
  :global(.away) a,
  .home {
    top: calc(100cqh - (100cqh - var(--top) - var(--tall-away)) / 2 - 11px);
    left: calc(50cqw - 24px + var(--place) * 148px);
    translate: -25% 0;
    scale: 0.5;
    color: var(--white);
  }

  /* The words turn white as they leave the sheets, and dark again as they come back. */
  :global(.away) a {
    transition-delay: 0s, 0s, 0s, 0s, 460ms, 0s, 0s;
  }

  :global(.away) a[aria-current] {
    border-color: var(--gold);
  }

  :global(.site:not(.away)) .home {
    visibility: hidden;
    opacity: 0;
  }

  :global(.away) .home {
    transition:
      opacity 340ms 420ms,
      border-color var(--hover);
  }
</style>
