<script lang="ts">
  import { EMAIL, LINKS } from '../lib/content';

  // One flat picture for each way to reach me, on a sheet of 24 by 24.
  const PICTURES: Record<string, string> = {
    Email: 'M2.5 4H21.5A1.5 1.5 0 0 1 23 5.5V6.2L12 13.2L1 6.2V5.5A1.5 1.5 0 0 1 2.5 4ZM1 8.6L12 15.6L23 8.6V18.5A1.5 1.5 0 0 1 21.5 20H2.5A1.5 1.5 0 0 1 1 18.5Z',
    GitHub:
      'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
    LinkedIn:
      'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    Resume: 'M5.5 1H14V6.5A1.5 1.5 0 0 0 15.5 8H21V21.5A1.5 1.5 0 0 1 19.5 23H5.5A1.5 1.5 0 0 1 4 21.5V2.5A1.5 1.5 0 0 1 5.5 1ZM16 1.6L20.4 6H16ZM7.5 11.5V13.3H17.5V11.5ZM7.5 15V16.8H17.5V15ZM7.5 18.5V20.3H13.5V18.5Z',
  };

  const links = LINKS.filter((link) => link.name in PICTURES);

  const COPIED = 'Copied to clipboard';
  let isCopied = $state(false);
  let timer: ReturnType<typeof setTimeout>;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // The browser does not allow copying, so the mail app opens instead.
      location.href = `mailto:${EMAIL}`;
      return;
    }
    isCopied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (isCopied = false), 2000);
  }
</script>

{#snippet picture(name: string)}
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={PICTURES[name]} /></svg>
{/snippet}

<div class="links">
  <p class="unseen" role="status">{isCopied ? COPIED : ''}</p>
  <ul>
    {#each links as { name, href } (name)}
      <li>
        {#if name === 'Email'}
          <button
            class={['named over', { told: isCopied }]}
            aria-label={isCopied ? COPIED : name}
            onclick={copyEmail}
          >
            {@render picture(name)}
          </button>
        {:else}
          <a class="named over" {href} aria-label={name} target="_blank" rel="noreferrer">{@render picture(name)}</a>
        {/if}
      </li>
    {/each}
  </ul>
</div>

<style>
  .links {
    margin-inline: auto -0.625rem;
  }

  ul {
    display: flex;
    gap: 0.125rem;
  }

  a,
  button {
    display: block;
    padding: 0.625rem;
    border-radius: var(--corner-sm);
    corner-shape: squircle;
    transition: background-color var(--hover);
  }

  a:hover,
  button:hover {
    background-color: var(--shade-hover);
  }

  svg {
    display: block;
    width: 1.375rem;
    fill: currentColor;
  }

  /* As big as a finger needs, with the last picture still level with the edge of the words. */
  @media (width < 62rem), (height < 35rem) {
    .links {
      margin-right: -0.8125rem;
    }

    ul {
      gap: 0;
    }

    a,
    button {
      padding: 0.8125rem;
    }
  }
</style>
