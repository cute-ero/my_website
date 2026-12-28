<script lang="ts">
  import { addressOf } from '../lib/place';

  // Back to where the reader came from. Whoever was sent the link has nothing behind it, so for them
  // it leads to the scratchpad, like any link.
  function goBack(event: MouseEvent) {
    const isInside = history.state?.isInside;
    const isNewTab = event.metaKey || event.ctrlKey;
    if (!isInside || isNewTab) return;
    event.preventDefault();
    history.back();
  }
</script>

<a href={addressOf('scratchpad')} onclick={goBack}>&lt; back</a>

<style>
  a {
    color: var(--quiet);
    transition: color var(--hover);
  }

  a:hover,
  a:focus-visible {
    color: var(--ink);
  }
</style>
