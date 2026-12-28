<script lang="ts">
  import { isOutside } from '../lib/links';

  let { href, name }: { href: string; name: string } = $props();
</script>

<!-- The one kind of big button. -->
<a {href} target={isOutside(href) ? '_blank' : undefined} rel={isOutside(href) ? 'noreferrer' : undefined}>{name}</a>

<style>
  a {
    display: grid;
    place-items: center;
    height: 2.5rem;
    padding-inline: 1.25rem;
    color: var(--page);
    background-color: var(--ink);
    border-radius: 0.9375rem;
    corner-shape: squircle;
    font-weight: 600;
    white-space: nowrap;
    transition: background-color var(--hover);
  }

  a:hover {
    background-color: color-mix(in srgb, var(--ink) 82%, var(--page));
  }
</style>
