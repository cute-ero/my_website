<script lang="ts">
  import { checksOf, HOLE_ACROSS, HOLES, PLATE, WRONG, type Look } from './part';

  let { look, isLit }: { look: Look; isLit: boolean } = $props();

  const isScan = $derived(look === 'scan' || look === 'scanGood');
  const checks = $derived(checksOf(look));
  const { width, height, corner } = PLATE;
  const outline = `M0 0H${width - corner}L${width} ${corner}V${height}H0Z`;
</script>

<div class={['page', { lit: isLit }]}>
  <svg class={{ scan: isScan, read: look === 'read' }} viewBox="-3 -2.4 12.4 15.6" aria-hidden="true">
    <path class="part" d={outline} />
    {#each HOLES as { x, y }, i (i)}
      <circle class={{ part: true, wrong: look === 'wrong' && i === WRONG }} cx={x} cy={y} r={HOLE_ACROSS / 2} />
    {/each}
    {#if look === 'hard' || look === 'waiting'}
      <rect class="mark" x={width - corner - 0.7} y="-0.7" width={corner + 1.4} height={corner + 1.4} rx="0.4" />
    {/if}

    <g class="sizes">
      <path d="M0 -0.4V-1.5M{width} {corner - 0.3}V-1.5M0 -1.1H{width}" />
      <path d="M-0.4 0H-1.6M-0.4 3H-1.6M-0.4 9H-1.6M-0.4 {height}H-1.6M-1.2 0V{height}" />
      <text x="3.2" y="-1.4">8</text>
      <text class="side" x="-1.5" y="1.5">3</text>
      <text class="side" x="-1.5" y="6">6</text>
      <text class="side" x="-1.5" y="10.5">3</text>
    </g>
  </svg>

  <ul>
    {#each checks as { name, value, result } (name)}
      <li class={{ bad: result === 'Fail' }}>
        <span>{name}</span>
        <span>{value}</span>
        <strong>{result}</strong>
      </li>
    {/each}
  </ul>
</div>

<style>
  .page {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 0.5rem;
    width: 15.5rem;
    padding: 1rem 1rem 0.875rem;
    border: var(--line) solid var(--ink);
    border-radius: 1.5rem;
    corner-shape: squircle;
    overflow: hidden;
    transition:
      border-color 160ms,
      box-shadow 160ms;
  }

  .lit {
    border-color: var(--red);
    box-shadow: var(--lit);
  }

  svg {
    width: 100%;
    height: 100%;
    fill: none;
    stroke: var(--ink);
    stroke-width: 0.09;
    stroke-linejoin: round;
    transition: rotate 400ms ease-out;
  }

  .sizes {
    stroke: var(--quiet);
    stroke-width: 0.05;
    transition: stroke var(--hover);
  }

  text {
    fill: var(--ink);
    stroke: none;
    font-size: 0.75px;
    font-weight: 500;
    text-anchor: middle;
  }

  .side {
    text-anchor: end;
    dominant-baseline: central;
  }

  /* The lines and numbers code goes through. */
  .read .sizes {
    stroke: var(--red);
  }

  .read text {
    fill: var(--red-text);
  }

  /* A page that went through a scanner: a little crooked, and only a picture. */
  .scan {
    rotate: -2deg;
  }

  .scan path,
  .scan circle {
    stroke: var(--quiet);
    stroke-dasharray: 0.16 0.1;
  }

  .mark {
    stroke: var(--red);
  }

  .wrong {
    fill: var(--red);
    stroke: var(--red);
  }

  ul {
    display: grid;
    gap: 0.3125rem;
    margin: 0;
    padding: 0;
    font-size: 0.75rem;
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: 4.25rem 1fr auto;
    line-height: 1.3;
  }

  li span {
    color: var(--quiet);
  }

  strong {
    font-weight: 600;
  }

  .bad strong {
    color: var(--red-text);
  }

  @media (width < 62rem), (height < 35rem) {
    .page {
      grid-template: 11rem / 8.25rem minmax(0, 1fr);
      gap: 1rem;
      width: auto;
      padding: 0.75rem 1rem;
    }

    ul {
      align-content: center;
      gap: 0.625rem;
    }

    /* What was checked and how it went, and under both what was read. */
    li {
      grid-template-columns: 1fr auto;
      min-height: 2.6em;
    }

    li span:nth-child(2) {
      grid-area: 2 / 1 / auto / -1;
    }
  }
</style>
