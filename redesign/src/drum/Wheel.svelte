<script lang="ts">
  import { untrack } from 'svelte';
  import { cubicOut } from 'svelte/easing';
  import { prefersReducedMotion, Tween } from 'svelte/motion';
  import type { Item } from '../lib/glance';
  import { addressOf, NAMES } from './names';
  import { rollOn, shorterWay } from './rounds';

  // The wheel of names. A finger may turn it to look, and only a tap on a name picks one.
  let { picked }: { picked: Item } = $props();

  // How far a finger goes from one name to the next, in pixels. Less than STILL is a tap with a finger
  // that is not quite still.
  const STEP = 48;
  const STILL = 6;
  // A busy phone tells of two moves at once, and that is no speed. So this is the least time between two.
  const FRAME = 8;
  // Two names show on each side of the middle, and the others are on the back of the wheel.
  const BEHIND = 3;

  // Which name is in the middle, counted on and on over many rounds. Halfway to the next one is a half.
  const middle = new Tween(
    untrack(() => NAMES.indexOf(picked)),
    { easing: cubicOut },
  );

  function glideTo(place: number) {
    middle.set(place, { duration: prefersReducedMotion.current ? 0 : 640 });
  }

  function showPicked() {
    const from = middle.target;
    glideTo(from + shorterWay(from, NAMES.indexOf(picked), NAMES.length));
  }

  // Only when another name is picked, or a finger could not turn the wheel away from it.
  $effect(() => {
    void picked;
    untrack(showPicked);
  });

  // Where the finger was last, and how fast it went there, in names a millisecond.
  let finger: { y: number; time: number; speed: number; isTurning: boolean } | undefined;
  let wasTurned = false;

  function onpointerdown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    wasTurned = false;
    finger = { y: event.clientY, time: event.timeStamp, speed: 0, isTurning: false };
  }

  function onpointermove(event: PointerEvent) {
    if (!finger || !event.isPrimary) return;
    // A mouse that was let go beside the wheel, before it turned anything, never said so here.
    if (event.buttons === 0) {
      finger = undefined;
      return;
    }

    const moved = event.clientY - finger.y;
    if (!finger.isTurning) {
      if (Math.abs(moved) < STILL) return;
      (event.currentTarget as Element).setPointerCapture(event.pointerId);
    }

    // The names go down with the finger, and the ones before them come.
    const turned = -moved / STEP;
    const time = Math.max(FRAME, event.timeStamp - finger.time);
    finger = { y: event.clientY, time: event.timeStamp, speed: turned / time, isTurning: true };
    middle.set(middle.current + turned, { duration: 0 });
  }

  function letGo(event: PointerEvent) {
    if (!finger || !event.isPrimary) return;
    const { isTurning, speed, time } = finger;
    finger = undefined;
    if (!isTurning) return;
    wasTurned = true;
    glideTo(Math.round(middle.current + rollOn(speed, event.timeStamp - time)));
  }

  // The click after a turn with a mouse is no tap. One from the keyboard has no `detail`, and always counts.
  function onclickcapture(event: MouseEvent) {
    if (!wasTurned || event.detail === 0) return;
    wasTurned = false;
    event.preventDefault();
    event.stopPropagation();
  }

  // The name that is picked already leads nowhere new, so it only comes back to the middle.
  function onclick(item: Item) {
    if (item === picked) showPicked();
  }

  // The first two are in full ink, or close to it, and it goes fast from there.
  const inkOf = (far: number) => Math.sqrt(Math.max(0, BEHIND - far) / 2);
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<ul class="wheel" aria-label="Experience and projects" {onpointerdown} {onpointermove} onpointerup={letGo} onpointercancel={letGo} {onclickcapture}>
  {#each NAMES as item, i (item.id)}
    {const off = $derived(shorterWay(middle.current, i, NAMES.length))}
    {const far = $derived(Math.abs(off))}
    <li style:--off={off} style:opacity={inkOf(far)} class={{ behind: far >= BEHIND }}>
      <a href={addressOf(item)} draggable="false" aria-current={item === picked ? 'true' : undefined} onclick={() => onclick(item)}>{item.name}</a>
    </li>
  {/each}
</ul>

<style>
  /* A drum seen from the front: the further from the middle, the flatter a name, and the closer to the next. */
  .wheel {
    --turn-of-one: 20deg;
    --round: 8.75rem;
    position: relative;
    height: 13.5rem;
    touch-action: none;
  }

  li {
    --angle: calc(var(--off) * var(--turn-of-one));
    position: absolute;
    inset: calc(50% - 1.5rem) var(--gutter) auto;
    scale: 1 cos(var(--angle));
    translate: 0 calc(sin(var(--angle)) * var(--round));
  }

  .behind {
    visibility: hidden;
  }

  a {
    display: grid;
    align-items: center;
    min-height: 3rem;
    padding-inline: calc(var(--side) - var(--gutter) + 0.75rem);
    border-radius: 0.9375rem;
    corner-shape: squircle;
    font-size: clamp(0.8125rem, 4.4vw, var(--size-lead));
    font-weight: 600;
    line-height: 1.2;
    user-select: none;
    -webkit-touch-callout: none;
    transition: color var(--hover);
  }

  a[aria-current] {
    color: var(--red-text);
    background: var(--shade);
  }

  @media (height < 38rem) {
    .wheel {
      --turn-of-one: 28deg;
      --round: 5.5rem;
      height: 10.25rem;
    }
  }

  /* Only three names show. */
  @media (width < 19rem) {
    .wheel {
      height: 7rem;
      overflow: clip;
    }
  }

  /* It stands beside the words. */
  @media (height < 30rem) {
    .wheel {
      align-self: center;
    }
  }
</style>
