<script lang="ts">
  import type { Item } from '../lib/glance';

  let { title, items, chosen }: { title: string; items: Item[]; chosen?: Item } = $props();
</script>

<section class="box">
  <h2>{title}</h2>
  <ul>
    {#each items as item (item.id)}
      <!-- A second click goes back to the summary. -->
      <li>
        <a href={item === chosen ? '#home' : `#home/${item.id}`} aria-current={item === chosen ? 'true' : undefined}>
          <strong>{item.name}</strong>
          <span>{item.subtext ?? item.about}</span>
        </a>
      </li>
    {/each}
  </ul>
</section>

<style>
  section {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 1.25rem;
    padding: 1.75rem 1.75rem 0.75rem;
  }

  h2 {
    font-size: var(--size-lead);
  }

  ul {
    display: grid;
    grid-auto-rows: 1fr;
  }

  li {
    display: grid;
    border-top: var(--line) solid var(--faint);
  }

  a {
    display: grid;
    align-content: center;
    line-height: 1.4;
    transition: color var(--hover);
  }

  strong {
    font-weight: 600;
  }

  span {
    color: var(--quiet);
    font-size: var(--size-small);
    text-wrap: balance;
  }

  a:hover,
  a[aria-current] {
    color: var(--red);
  }
</style>
