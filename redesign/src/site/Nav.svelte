<script lang="ts">
  import { NAME } from '../lib/content';
  import { PARTS, type Part } from '../lib/place';

  let { part }: { part: Part } = $props();
</script>

<header>
  <a class="name" href="#home">{NAME}</a>
  <nav>
    {#each PARTS as name (name)}
      <a href="#{name}" aria-current={name === part ? 'true' : undefined}>{name}</a>
    {/each}
  </nav>
</header>

<style>
  header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 10;
    display: flex;
    align-items: center;
    height: calc(var(--cell) * 2);
    padding-inline: calc(50vw - var(--cell) * 18);
    background: var(--white);
  }

  .name {
    font-size: var(--size-lead);
    font-weight: 700;
  }

  nav {
    display: flex;
    gap: var(--cell);
    margin-left: auto;
  }

  nav a {
    padding-block: 0.5rem;
    font-weight: 500;
    transition: color var(--hover);
  }

  nav a:hover,
  nav a[aria-current] {
    color: var(--red);
  }

</style>
