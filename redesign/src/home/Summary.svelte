<script lang="ts">
  import { SUMMARY, type Item } from '../lib/glance';
  import { STACK } from '../lib/stack';
  import Go from '../site/Go.svelte';
  import Links from './Links.svelte';

  // The job or project that was clicked, or nothing: then it is about me.
  let { item }: { item?: Item } = $props();
</script>

<section class="box" aria-live="polite">
  {#key item}
    <div class="inside">
      <header>
        <h1>{item?.name ?? 'Summary'}</h1>
        {#if item}<p>{item.about}</p>{/if}
        {#if item?.period}<p>{item.period}</p>{/if}
      </header>

      <ul class="points">
        {#each item?.points ?? SUMMARY as point (point)}<li>{point}</li>{/each}
      </ul>

      {#if !item}
        <h2>Tech stack</h2>
        <dl>
          {#each STACK as { name, tools } (name)}
            <dt>{name}</dt>
            <dd>{#each tools as tool (tool)}<span>{tool}</span>{/each}</dd>
          {/each}
        </dl>
      {/if}
    </div>
  {/key}

  <footer>
    {#if item?.github}<Go href={item.github} name="GitHub" />{/if}
    {#if item?.live}<Go href={item.live} name="Live" />{/if}
    <Links />
  </footer>
</section>

<style>
  section {
    display: grid;
    grid-template-rows: 1fr auto;
    padding: 1.75rem 2rem 1.375rem;
  }

  .inside {
    animation: show 260ms ease-out;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
  }

  header {
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.5;
  }

  h1,
  h2 {
    color: var(--ink);
    font-size: var(--size-lead);
  }

  h1 {
    margin-bottom: 0.25rem;
  }

  .points {
    display: grid;
    gap: 0.625rem;
    margin-block: 1.5rem 2rem;
    padding-left: 1.25rem;
    list-style: disc;
    font-weight: 500;
    line-height: 1.5;
    text-wrap: balance;
  }

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.75rem 1.5rem;
    margin-top: 1rem;
  }

  dd {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
    font-weight: 500;
  }

  dt {
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.6;
  }

  footer {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    min-height: 2.75rem;
  }
</style>
