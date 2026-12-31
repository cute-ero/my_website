<script lang="ts">
  import Person from './Person.svelte';
</script>

<svg viewBox="0 0 240 180">
  <rect x="60" y="30" width="120" height="40" rx="9" />
  <rect x="34" y="78" width="38" height="72" rx="9" />
  <rect x="168" y="78" width="38" height="72" rx="9" />
  <g class="lit" transform="translate(120 116) scale(1.35)"><Person /></g>
</svg>

<style>
  svg {
    fill: var(--words);
  }

  .lit {
    fill: var(--lit);
  }
</style>
