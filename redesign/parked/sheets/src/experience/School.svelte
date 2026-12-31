<script lang="ts">
  import { SCHOOL } from '../lib/content';

  let { open }: { open?: string } = $props();
</script>

<a href="#experience/{SCHOOL.id}" aria-current={open === SCHOOL.id}>
  <span class="company">{SCHOOL.company}</span>
  <span>{SCHOOL.role}</span>
  <span class="period">{SCHOOL.period}</span>
  <strong class="display">{SCHOOL.number}</strong>
</a>

<style>
  a {
    position: absolute;
    inset: 0;
    display: grid;
    align-content: center;
    padding: 0 var(--space-8);
    outline-offset: calc(var(--space-3) * -1);
  }

  .company {
    transition: color var(--hover);
  }

  a:hover .company,
  a[aria-current='true'] .company {
    color: var(--accent);
  }

  .period {
    color: var(--quiet);
    font-size: var(--size-small);
  }

  strong {
    position: absolute;
    right: var(--space-8);
    bottom: var(--space-6);
    font-size: calc(56px * var(--display-scale));
    line-height: 1;
    text-box: trim-end cap alphabetic;
  }
</style>
