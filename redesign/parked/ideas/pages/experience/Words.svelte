<script lang="ts">
  import { arrive, leave } from '../../lib/turns';
  import type { Place } from './places';

  let { place }: { place: Place } = $props();
</script>

<!-- The box around this has a fixed size. Old and new words lie on top of each other in it. -->
<div class="words" aria-live="polite">
  {#key place.id}
    <article in:arrive={{ wait: 160 }} out:leave>
      <h1 class="display">{place.company}</h1>
      <p class="role">{place.role}</p>
      <p class="period">{place.period}</p>
      <p class="line">{place.line}</p>
      <ul>
        {#each place.facts as fact (fact)}
          <li>{fact}</li>
        {/each}
      </ul>
    </article>
  {/key}
</div>

<style>
  .words {
    position: relative;
    width: 100%;
    height: 100%;
  }

  article {
    position: absolute;
    inset: 0;
    text-wrap: balance;
  }

  h1 {
    font-size: calc(var(--title, var(--size-title) * 0.8) * var(--display-scale));
    line-height: 1.1;
    white-space: nowrap;
  }

  /* Red like the picked shape: the same color says it is the same job. */
  .role {
    margin-top: var(--space-4);
    color: var(--accent);
    font-size: var(--size-read);
  }

  .period {
    color: var(--quiet);
  }

  .line {
    margin-top: min(var(--space-6), 2.4cqh);
    font-size: var(--size-read);
  }

  ul {
    display: grid;
    gap: var(--space-2);
    margin-top: min(var(--space-4), 1.8cqh);
    color: var(--quiet);
  }
</style>
