<script lang="ts">
  import type { Row } from '../lib/glance';

  let { rows }: { rows: Row[] } = $props();
</script>

<!-- A list where every row is a link: a name, and a few quiet words under it. -->
<ul>
  {#each rows as { href, name, text, isOpen } (name)}
    <li>
      <a
        {href}
        target={href.startsWith('#') ? undefined : '_blank'}
        rel={href.startsWith('#') ? undefined : 'noreferrer'}
        aria-current={isOpen ? 'true' : undefined}
      >
        <strong>{name}</strong>
        <span>{text}</span>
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

  /* Red is for the row that is open, never for hover. */
  a[aria-current] {
    color: var(--red-text);
  }
</style>
