<script lang="ts">
  import { onMount } from 'svelte';
  import { cubicInOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import { slide } from 'svelte/transition';
  import { ABOUT_ME, EXPERIENCE, PROJECTS, type Item } from '../../src/lib/glance';
  import { BLOGS, SECTIONS } from '../../src/lib/notes';
  import Doors from '../../src/home/Doors.svelte';
  import Words from '../../src/showcase/pde/Words.svelte';
  import Go from '../../src/site/Go.svelte';
  import Bar from '../shared/Bar.svelte';
  import Contacts from '../shared/Contacts.svelte';
  import { entriesOf, groundOf, type Entry } from '../shared/notes';
  import Reel from '../shared/Reel.svelte';
  import { route } from '../shared/route.svelte';
  import Top from '../shared/Top.svelte';

  // One thing fills the screen. A swipe up is the next one, a swipe sideways the next section.
  const SHOTS: Record<string, { src: string; poster?: string; ground: string; grow?: number }> = {
    breader: { src: '/media/breader-immersive.mp4', poster: '/media/breader-immersive-poster.webp', ground: '#000' },
    jello: { src: '/media/jello-play.mp4', poster: '/media/jello-play-poster.webp', ground: '#000', grow: 1.72 },
    paribelle: { src: '/media/paribelle-phone.webp', ground: '#f7e8ec' },
  };

  type Screen = { id: string; item?: Item; entry?: Entry };
  interface Column {
    name: string;
    ground?: string;
    screens: Screen[];
  }

  const ofItems = (items: Item[]): Screen[] => items.map((item) => ({ id: item.id, item }));
  const HOME: Column[] = [
    { name: 'About Me', screens: [{ id: 'me' }] },
    { name: 'Experience', screens: ofItems(EXPERIENCE) },
    { name: 'Projects', screens: ofItems(PROJECTS) },
  ];
  const NOTES: Column[] = SECTIONS.map((section) => {
    const screens = entriesOf(section).map((entry) => ({ id: entry.id, entry }));
    return { name: section.name, ground: groundOf(section), screens };
  });

  const isHome = $derived(route.place.part === 'home');
  const columns = $derived(isHome ? HOME : NOTES);
  const open = $derived(route.place.item);

  let row = $state<HTMLElement>();
  let tabs = $state<HTMLElement>();
  let across = $state(0);
  // How far down each column is.
  let downs = $state<number[]>([]);
  const ground = $derived(columns[across]?.ground);
  const down = $derived(downs[across] ?? 0);

  const behavior = $derived<ScrollBehavior>(prefersReducedMotion.current ? 'instant' : 'smooth');

  function onAcross() {
    across = Math.min(columns.length - 1, Math.round(row!.scrollLeft / row!.clientWidth));
  }

  function onDown(event: Event, i: number) {
    const column = event.currentTarget as HTMLElement;
    downs[i] = Math.round(column.scrollTop / column.clientHeight);
  }

  const goTo = (i: number) => row?.scrollTo({ left: i * row.clientWidth, behavior });

  $effect(() => {
    const tab = tabs?.children[across] as HTMLElement | undefined;
    if (tab) tabs!.scrollTo({ left: tab.offsetLeft - (tabs!.clientWidth - tab.offsetWidth) / 2, behavior });
  });

  // A project's own line is under its picture, unless it is a long one.
  const SHORT = 70;

  // The fewer words, the bigger they are, as on the wide scratchpad.
  function sizeOf(words: string) {
    if (words.length < 110) return 'min(1.75rem, 7.4vw)';
    if (words.length < 200) return 'min(1.5rem, 6.4vw)';
    if (words.length < 340) return 'min(1.25rem, 5.6vw)';
    return 'var(--size-read)';
  }

  onMount(() => {
    route.staysPut = true;
    return () => (route.staysPut = false);
  });
</script>

<Top {ground} />
{#key isHome}
  <main class={['phone', ground]} style:--count={columns.length}>
    <div class="tabs" bind:this={tabs}>
      {#each columns as { name }, i (name)}
        <button onclick={() => goTo(i)} aria-current={i === across ? 'true' : undefined}>{name}</button>
      {/each}
    </div>
    <div class="row" bind:this={row} onscroll={onAcross}>
      {#each columns as column, i (column.name)}
        <div class={['column', column.ground]} onscroll={(event) => onDown(event, i)}>
          {#each column.screens as screen, at (screen.id)}
            <section>
              {#if screen.item}
                {@render thing(screen.item, i === across && at === down)}
              {:else if screen.entry}
                {@render note(screen.entry)}
              {:else}
                <div class="me">{#each ABOUT_ME as text (text)}<Words {text} />{/each}</div>
                <div class="contacts"><Contacts /></div>
              {/if}
            </section>
          {/each}
        </div>
      {/each}
    </div>
    {#if columns[across].screens.length > 1}
      <p class={['ticks', { dense: columns[across].screens.length > 10 }]} aria-hidden="true">
        {#each columns[across].screens as { id }, i (id)}<i class={{ on: i === down }}></i>{/each}
      </p>
    {/if}
  </main>
{/key}
<Bar {ground} />

{#snippet thing(item: Item, isHere: boolean)}
  {const shot = $derived(SHOTS[item.id])}
  {const isOpen = $derived(open === item.id)}
  {#if shot}<div class="shot"><Reel {shot} name={item.name} {isHere} /></div>{/if}
  <div class={['words', { bare: !shot, isOpen }]}>
    <h2>{item.name}</h2>
    {#if item.period}<p class="small">{item.about}<br />{item.period}</p>{/if}
    {#if isOpen}
      <div class="rest" transition:slide={{ duration: prefersReducedMotion.current ? 0 : 320, easing: cubicInOut }}>
        {#each item.points as text (text)}<Words {text} />{/each}
      </div>
    {:else}
      <div class="first"><Words text={shot && item.about.length < SHORT ? item.about : item.points[0]} /></div>
    {/if}
    <p class="doors">
      <a href={isOpen ? '/#home' : `/#home/${item.id}`}>{isOpen ? '< back' : `${item.points.length - 1} more`}</a>
      <Doors {item} />
    </p>
  </div>
{/snippet}

{#snippet note({ note, section, href }: Entry)}
  {const isBlog = $derived(section === BLOGS)}
  <div class="note">
    <h2 class={{ big: isBlog }}>{note.name}</h2>
    <p class="small">{note.date}{isBlog ? `, ${note.minutes} min` : ''}</p>
    {#if isBlog}
      <p class="said">{note.line}</p>
    {:else}
      <p class="said" style:font-size={sizeOf(note.body.join(' '))}>{note.body.join('\n\n')}</p>
    {/if}
    {#if isBlog || note.link}
      <p class="doors">
        {#if isBlog}<Go {href} name="Read" />{/if}
        {#if note.link}<Go href={note.link.href} name={note.link.name} />{/if}
      </p>
    {/if}
  </div>
{/snippet}

<style>
  main {
    --tabs: 3rem;
    position: relative;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    height: 100vh;
    height: 100svh;
    padding: var(--top) 0 var(--dock);
    background: var(--page);
  }

  .tabs {
    display: flex;
    gap: 1.5rem;
    height: var(--tabs);
    padding-inline: var(--side);
    overflow: auto hidden;
    scrollbar-width: none;
  }

  .tabs button {
    flex: none;
    color: var(--quiet);
    font-size: clamp(0.8125rem, 4.4vw, var(--size-text));
    font-weight: 600;
  }

  .tabs [aria-current] {
    color: var(--gold-text);
  }

  main[class*='on-'] .tabs [aria-current] {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-thickness: 0.125rem;
    text-underline-offset: 0.375rem;
  }

  .row {
    display: flex;
    min-height: 0;
    overflow: auto hidden;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .column {
    flex: 0 0 100%;
    color: var(--ink);
    background: var(--page);
    overflow: hidden auto;
    overscroll-behavior-y: contain;
    scroll-snap-type: y mandatory;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    scrollbar-width: none;
  }

  section {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .shot {
    flex: 1;
    min-height: 0;
  }

  .words {
    display: flex;
    flex-direction: column;
    max-height: 100%;
    padding: 1.25rem calc(var(--side) + 0.75rem) 0.75rem var(--side);
    background: var(--page);
  }

  .words .doors {
    align-items: center;
    padding-top: 0.75rem;
    margin-top: auto;
  }

  .doors a {
    padding: 0.8125rem 1rem 0.8125rem 0;
    margin-right: auto;
    color: var(--quiet);
    font-weight: 600;
  }

  h2 {
    font-size: var(--size-title);
    font-weight: 700;
    line-height: 1.25;
    text-wrap: balance;
  }

  .small {
    margin-top: 0.375rem;
    color: var(--quiet);
    font-size: 0.875rem;
    line-height: 1.5;
  }

  .first {
    margin-top: 0.5rem;
  }

  .first :global(p) {
    font-size: 1rem;
    line-height: 1.5;
    text-wrap: pretty;
  }

  /* With no picture the words have the whole screen, so they are bigger. */
  .bare {
    flex: 1;
  }

  .bare .first {
    margin-top: 2rem;
  }

  .bare .first :global(p) {
    font-size: min(1.5rem, 6.4vw);
    line-height: 1.45;
  }

  .rest {
    display: grid;
    gap: 0.875rem;
    min-height: 0;
    padding-top: 1rem;
    overflow: hidden auto;
    overscroll-behavior: contain;
  }

  .rest :global(p) {
    font-size: 1rem;
    line-height: 1.5;
    text-wrap: pretty;
  }

  .isOpen h2 {
    color: var(--red-text);
  }

  .me {
    display: grid;
    gap: 1.5rem;
    padding: 1.5rem var(--side) 0;
  }

  .me :global(p) {
    font-size: min(1.375rem, 5.7vw);
    line-height: 1.45;
    text-wrap: pretty;
  }

  .contacts {
    padding-inline: var(--side);
    margin-top: auto;
  }

  .note {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.5rem calc(var(--side) + 0.75rem) 0.75rem var(--side);
    overflow: hidden auto;
  }

  .note h2 {
    font-size: var(--size-lead);
    font-weight: 600;
  }

  .note .big {
    font-size: min(1.75rem, 7.4vw);
    font-weight: 700;
  }

  .said {
    margin-top: 1.25rem;
    font-size: min(1.25rem, 5.6vw);
    line-height: 1.5;
    text-wrap: pretty;
    white-space: pre-line;
  }

  .doors {
    display: flex;
    flex: none;
    gap: 0.625rem;
  }

  .note .doors {
    padding-top: 1.25rem;
    margin-top: auto;
  }

  /* How many there are, and which one this is. */
  .ticks {
    position: absolute;
    top: 50%;
    right: 0.375rem;
    display: grid;
    gap: 0.375rem;
    translate: 0 -50%;
    pointer-events: none;
  }

  .ticks i {
    width: 0.1875rem;
    height: 1rem;
    background: color-mix(in srgb, var(--quiet) 45%, transparent);
    border-radius: 0.125rem;
  }

  .ticks.dense i {
    height: 0.5rem;
  }

  .ticks .on {
    background: var(--ink);
  }

  /* They also stand over pictures, light and dark ones. */
  main:not([class*='on-']) .ticks {
    mix-blend-mode: difference;
  }

  main:not([class*='on-']) .ticks i {
    background: #777;
  }

  main:not([class*='on-']) .ticks .on {
    background: #fff;
  }
</style>
