<script lang="ts">
  import { LINKS } from './content';
</script>

<ul>
  {#each LINKS as link (link.name)}
    <li><a href={link.href} target="_blank" rel="noreferrer">{link.name}</a></li>
  {/each}
</ul>

<style>
  ul {
    display: flex;
    gap: var(--space-8);
    font-size: var(--size-links);
  }

  a {
    transition: color var(--hover);
  }

  a:hover {
    color: var(--link-hover, var(--red-text));
  }
</style>
