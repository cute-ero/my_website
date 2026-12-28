<script lang="ts">
  import type { ProjectId } from '../content';

  let { id, wide = false }: { id: ProjectId; wide?: boolean } = $props();

  // Drawn on a 600 square. The ground runs far past it, so a wide box is filled too.
  // One part of every picture is `lit`: it goes from --rest to --hot when the link or
  // button around the picture is pointed at.

  // Ink with a little light on it, for shapes that should stay in the dark.
  const DIM = 'color-mix(in srgb, var(--white) 13%, var(--ink))';

  // Breader dims the page and lights up the phrase being read.
  const PAGE_LINES = [
    [150, 200, 106],
    [226, 92, 138],
    [122, 214, 120],
    [92, 160, 204],
    [246, 126],
  ];
  const PHRASE_LINE = 2;

  // On a wide cover the page goes on to both sides.
  const SIDE_WORDS = [
    { line: 0, left: -128, width: 110 },
    { line: 0, left: 510, width: 110 },
    { line: 1, left: -128, width: 46 },
    { line: 1, left: -64, width: 46 },
    { line: 1, left: 510, width: 110 },
    { line: 2, left: -128, width: 110 },
    { line: 2, left: 510, width: 46 },
    { line: 2, left: 574, width: 46 },
    { line: 3, left: -128, width: 110 },
    { line: 3, left: 510, width: 110 },
    { line: 4, left: -128, width: 110 },
    { line: 4, left: 408, width: 130 },
  ];

  function wordsOf(widths: number[]) {
    let left = 0;
    return widths.map((width) => {
      const word = { left, width };
      left += width + 18;
      return word;
    });
  }

  function wordColor(line: number, word: number) {
    if (line === PHRASE_LINE && word === 0) return 'var(--white)';
    return DIM;
  }

  const WHITE_KEYS = [0, 1, 2, 3, 4];
  const BLACK_KEYS = [1, 2, 4];
  const PLAYED_KEY = 3;

  // Anchor8 lets most calls through, stops one and asks a human about another.
  const CALLS = Array.from({ length: 16 }, (_, index) => ({ index, x: (index % 4) * 118, y: Math.floor(index / 4) * 118 }));
  const REVIEW = 7;
  const BLOCKED = 9;

  const RINGS = ['--gold', '--white', '--red', '--ink', '--gold'];
</script>

<svg viewBox="0 0 600 600" width="100%" height="100%" aria-hidden="true">
  {#if id === 'breader'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--ink)" />
    <g transform="translate(54 98)">
      {#each PAGE_LINES as widths, line (line)}
        {#each wordsOf(widths) as word, index (index)}
          {#if line === PHRASE_LINE && index === 1}
            <rect class="lit" style="--rest: var(--gold); --hot: var(--white)" x={word.left} y={line * 88} width={word.width} height="52" rx="16" />
          {:else}
            <rect x={word.left} y={line * 88} width={word.width} height="52" rx="16" fill={wordColor(line, index)} />
          {/if}
        {/each}
      {/each}
      {#if wide}
        {#each SIDE_WORDS as word (word)}
          <rect x={word.left} y={word.line * 88} width={word.width} height="52" rx="16" fill={DIM} />
        {/each}
      {/if}
    </g>
  {:else if id === 'jello'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--red)" />
    {#each WHITE_KEYS as key (key)}
      {#if key === PLAYED_KEY}
        <rect class="lit" style="--rest: var(--gold); --hot: var(--red-deep)" x={64 + key * 96} y="120" width="88" height="360" rx="22" />
      {:else}
        <rect x={64 + key * 96} y="120" width="88" height="360" rx="22" fill="var(--white)" />
      {/if}
    {/each}
    {#each BLACK_KEYS as key (key)}
      <rect x={32 + key * 96} y="120" width="56" height="212" rx="16" fill="var(--ink)" />
    {/each}
  {:else if id === 'dodo'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--gold)" />
    <path d="M250 474v52h-34M330 474v52h-34" fill="none" stroke="var(--red)" stroke-width="16" stroke-linejoin="round" />
    <path d="M136 360c0-86 62-136 142-136 28 0 44-14 44-44 0-52 36-88 84-88s80 34 80 78c0 40-24 60-34 92-8 26-4 54-4 88 0 82-68 138-156 138S136 442 136 360z" fill="var(--ink)" />
    <path d="M136 360c-34-8-62-34-66-74 26 16 50 16 78 10z" fill="var(--white)" />
    <path class="lit" style="--rest: var(--red); --hot: var(--white)" d="M452 132c62 0 98 26 98 66 0 22-12 40-30 50 2-34-22-52-74-52z" />
    <circle cx="418" cy="150" r="13" fill="var(--white)" />
    <path d="M196 372c0-44 40-70 92-70 0 62-26 100-66 100-16 0-26-10-26-30z" fill={DIM} />
  {:else if id === 'paribelle'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--red)" />
    <path
      d="M258 84l-66 26-78 214 50 18 58-122-42 302h240l-42-302 58 122 50-18-78-214-66-26c-6 20-22 30-42 30s-36-10-42-30z"
      fill="var(--white)"
      stroke="var(--white)"
      stroke-width="12"
      stroke-linejoin="round"
    />
    <path class="lit" style="--rest: var(--gold); --hot: var(--ink)" d="M293 128h14v92a7 7 0 0 1-14 0zM182 470h236l3 22H179z" />
    <path d="M295 446h10v82h-10z" fill="var(--red)" />
  {:else if id === 'spoin'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--ink)" />
    <rect x="190" y="130" width="220" height="320" rx="36" fill="var(--red)" transform="rotate(-16 300 520)" />
    <rect x="190" y="130" width="220" height="320" rx="36" fill="var(--gold)" transform="rotate(16 300 520)" />
    <rect x="190" y="130" width="220" height="320" rx="36" fill="var(--white)" />
    <rect class="lit" style="--rest: var(--red); --hot: var(--gold)" x="216" y="156" width="168" height="150" rx="22" />
    <path d="M226 346h148M226 382h148M226 418h84" stroke="var(--ink)" stroke-width="14" stroke-linecap="round" />
  {:else if id === 'anchor8'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--gold)" />
    <g transform="translate(84 84)">
      {#each CALLS as call (call.index)}
        {#if call.index === BLOCKED}
          <rect class="lit" style="--rest: var(--red); --hot: var(--white)" x={call.x} y={call.y} width="78" height="78" rx="26" />
        {:else if call.index === REVIEW}
          <rect x={call.x} y={call.y} width="78" height="78" rx="26" fill="var(--white)" />
        {:else}
          <rect x={call.x} y={call.y} width="78" height="78" rx="26" fill="var(--ink)" />
        {/if}
      {/each}
    </g>
  {:else if id === 'trippinator'}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--ink)" />
    <rect class="lit" style="--rest: var(--red); --hot: var(--red-deep)" x="60" y="60" width="480" height="480" rx="150" />
    {#each RINGS as color, ring (ring)}
      <rect
        x={102 + ring * 42}
        y={102 + ring * 42}
        width={396 - ring * 84}
        height={396 - ring * 84}
        rx={126 - ring * 24}
        fill="var({color})"
      />
    {/each}
  {:else}
    <rect x="-900" y="-900" width="2400" height="2400" fill="var(--red)" />
    <rect x="130" y="104" width="340" height="420" rx="48" fill="var(--ink)" />
    <rect x="212" y="66" width="176" height="80" rx="30" fill="var(--white)" />
    <rect class="lit" style="--rest: var(--gold); --hot: var(--red)" x="172" y="188" width="256" height="84" rx="26" />
    <rect x="172" y="290" width="256" height="84" rx="26" fill="var(--white)" />
    <rect x="172" y="392" width="256" height="84" rx="26" fill="var(--white)" />
  {/if}
</svg>

<style>
  .lit {
    fill: var(--rest);
    transition: fill var(--hover);
  }

  :global(:is(a, button):hover) .lit {
    fill: var(--hot);
  }
</style>
