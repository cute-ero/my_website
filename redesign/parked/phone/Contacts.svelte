<script lang="ts">
  import { EMAIL, LINKS } from '../../src/lib/content';

  // Words and not icons: nothing can be pointed at here to ask for its name.
  let isCopied = $state(false);
  let timer: ReturnType<typeof setTimeout>;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      location.href = `mailto:${EMAIL}`;
      return;
    }
    isCopied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (isCopied = false), 2000);
  }
</script>

<ul>
  {#each LINKS as { name, href } (name)}
    <li>
      {#if name === 'Email'}
        <button onclick={copyEmail} aria-live="polite">{isCopied ? 'Copied' : name}</button>
      {:else}
        <a {href} target="_blank" rel="noreferrer">{name}</a>
      {/if}
    </li>
  {/each}
</ul>

<style>
  ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    column-gap: 0.75rem;
  }

  a,
  button {
    display: grid;
    align-items: center;
    min-width: 3rem;
    min-height: 3rem;
    font-size: clamp(0.8125rem, 4.2vw, var(--size-text));
    font-weight: 600;
  }

  /* Two and two, where all four have no room. */
  @media (width < 20rem) {
    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
  }

  /* As wide as `Copied`, so the others stay where they are. */
  button {
    min-width: 6ch;
  }
</style>
