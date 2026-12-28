<script lang="ts">
  import { FOCUS, LINKS, NAME, OPEN_TO, PLACE, ROLE, SCHOOL, ZONE } from '../lib/content';
  import { STACK } from '../lib/stack';

  // The tool that is pressed. Everything made with it stays bright.
  let { tool = $bindable() }: { tool?: string } = $props();

  function press(name: string) {
    if (tool === name) tool = undefined;
    else tool = name;
  }

  // The pressed tool lets go when the page is left.
  $effect(() => () => (tool = undefined));
</script>

<header>
  <div>
    <h1 class="display">{NAME}</h1>
    <p class="role">{ROLE}</p>
    <p>{FOCUS}</p>
  </div>
  <div class="aside">
    <ul>
      {#each LINKS as link (link.name)}
        <li><a href={link.href} target="_blank" rel="noreferrer">{link.name}</a></li>
      {/each}
    </ul>
    <p>{PLACE}, {ZONE}</p>
    <p>{OPEN_TO}</p>
  </div>
</header>

<!-- The row of projects lies between these two. It is the shelf, in Site.svelte. -->

<footer>
  <dl>
    {#each STACK as group (group.name)}
      <dt>{group.name}</dt>
      <dd>
        {#each group.tools as { name } (name)}
          <button class={{ dim: tool && tool !== name }} aria-pressed={tool === name} onclick={() => press(name)}>
            {name}
          </button>
        {/each}
      </dd>
    {/each}
    <dt>Education</dt>
    <dd><a class="school" href="#experience/{SCHOOL.id}">{SCHOOL.role} at {SCHOOL.company}, {SCHOOL.number}</a></dd>
  </dl>
</footer>

<style>
  header {
    position: absolute;
    top: var(--pad);
    right: var(--pad);
    left: var(--pad);
  }

  h1 {
    margin-bottom: var(--space-6);
    font-size: calc(var(--size-name) * var(--display-scale));
    line-height: 1;
    text-box: trim-start cap alphabetic;
  }

  .role {
    color: var(--accent);
    font-size: var(--size-read);
  }

  /* It stands above the end of the line about focus, so a narrow sheet may let them overlap. */
  .aside {
    position: absolute;
    top: 0;
    right: 0;
    color: var(--quiet);
    font-size: var(--size-small);
    text-align: right;
  }

  ul {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-6);
    margin-bottom: var(--space-4);
    color: var(--words);
    font-size: var(--size-text);
    line-height: 1;
  }

  footer {
    position: absolute;
    right: var(--pad);
    bottom: var(--pad);
    left: var(--pad);
  }

  dl {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: var(--space-1) var(--space-8);
    font-size: var(--size-small);
  }

  dt {
    color: var(--quiet);
  }

  dd {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--space-4);
  }

  button {
    border-bottom: var(--ring) solid transparent;
    transition: border-color var(--hover), color var(--hover), opacity var(--hover);
  }

  button:hover {
    color: var(--accent);
  }

  button[aria-pressed='true'] {
    border-color: var(--accent);
    color: var(--accent);
  }

  .dim {
    opacity: 0.45;
  }

  a {
    padding-bottom: 3px;
    border-bottom: var(--ring) solid var(--words);
    transition: border-color var(--hover), color var(--hover);
  }

  .school {
    border-color: transparent;
  }

  a:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
</style>
