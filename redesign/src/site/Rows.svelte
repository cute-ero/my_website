<script lang="ts">
  import type { Row } from '../lib/glance';
  import { isOutside } from '../lib/links';

  let { rows }: { rows: Row[] } = $props();
</script>

<!-- A list where every row is a link: a name, and maybe a few quiet words under it. -->
<ul>
  {#each rows as { href, name, text, aside, isOpen, wasOpen } (href)}
    <li>
      <a
        {href}
        target={isOutside(href) ? '_blank' : undefined}
        rel={isOutside(href) ? 'noreferrer' : undefined}
        aria-current={isOpen ? 'true' : undefined}
        data-here={isOpen || wasOpen ? '' : undefined}
      >
        <strong>{name}</strong>
        {#if text}<span>{text}</span>{/if}
        {#if aside}<small>{aside}</small>{/if}
      </a>
    </li>
  {/each}
</ul>

<style>
  /* The gap between two rows is part of the links, so there is no dead spot between them. */
  ul {
    margin-block: calc(var(--row-gap) / -2);
  }

  a {
    position: relative;
    display: block;
    isolation: isolate;
    padding-block: calc(var(--row-gap) / 2);
    line-height: 1.4;
  }

  /* Under the pointer the row lies on a slightly lighter surface, and its words lean in a little. */
  a::before {
    position: absolute;
    z-index: -1;
    inset: 0.375rem -0.875rem;
    background: var(--shade-hover);
    border-radius: var(--corner-sm);
    corner-shape: squircle;
    opacity: 0;
    transition: opacity var(--hover);
    content: '';
  }

  a:is(:hover, :focus-visible)::before {
    opacity: 1;
  }

  strong,
  span {
    display: block;
    transition: translate var(--hover);
  }

  a:is(:hover, :focus-visible) > * {
    translate: 0.25rem;
  }

  strong {
    font-weight: 600;
  }

  span {
    color: var(--quiet);
    font-size: var(--size-small);
    text-wrap: balance;
  }

  a:has(small) {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 1.5rem;
    align-items: baseline;
  }

  small {
    color: var(--quiet);
    font-size: var(--size-small);
    white-space: nowrap;
  }

  a:is(:hover, :focus-visible) > small {
    translate: none;
  }

  /* Red is for the row that is open, never for hover. */
  a[aria-current] {
    color: var(--red-text);
  }
</style>
