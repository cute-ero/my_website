<script lang="ts">
  import type { Snippet } from 'svelte';
  import { SHOWN } from '../lib/glance';

  // Around a list: only its first rows show, and the rest scrolls inside. A shorter one stays as it is.
  let { children }: { children: Snippet } = $props();

  // Rows can be one or two lines tall, so the last one that shows is measured.
  function fit(box: HTMLElement) {
    const list = box.firstElementChild!;
    let isNew = true;

    function measure() {
      const last = list.children[SHOWN - 1];
      const height = last ? last.getBoundingClientRect().bottom - list.getBoundingClientRect().top : undefined;
      box.style.maxHeight = height ? `${height}px` : '';

      // The row this page is about may be one of those further down.
      if (isNew) box.querySelector('[data-here]')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      isNew = false;
    }

    // At once, as a page that turns is looked at before the first frame.
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(list);
    return () => watch.disconnect();
  }
</script>

<div class="scrolls" {@attach fit}>{@render children()}</div>

<style>
  /* The gap between two rows is part of the rows, also above the first one. */
  div {
    margin-block: calc(var(--row-gap) / -2);
  }

  div > :global(ul) {
    margin-block: 0;
  }
</style>
