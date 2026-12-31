<script lang="ts">
  import { SECTIONS } from '../lib/notes';
  import { pick } from '../lib/place';
  import type { Place } from '../lib/place';

  let { place }: { place?: Place } = $props();

  const open = $derived(pick(SECTIONS, place?.item));
</script>

<ul>
  {#each SECTIONS as section (section.id)}
    <li>
      <a href="#scratchpad/{section.id}" aria-current={section === open}>
        <strong>{section.name}</strong>
        <span>{section.notes.length}</span>
      </a>
    </li>
  {/each}
</ul>

<style>
  ul {
    display: grid;
    gap: var(--space-6);
    padding: var(--space-8) var(--space-6);
  }

  a {
    display: grid;
    justify-items: start;
    line-height: 1.3;
  }

  strong {
    font-weight: inherit;
    text-decoration: underline transparent var(--ring);
    text-underline-offset: 0.3em;
    transition: text-decoration-color var(--hover);
  }

  a:hover strong,
  a[aria-current='true'] strong {
    text-decoration-color: var(--words);
  }

  span {
    margin-top: var(--space-1);
    font-size: var(--size-small);
  }
</style>
