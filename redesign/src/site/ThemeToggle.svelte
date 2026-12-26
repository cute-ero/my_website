<script lang="ts">
  import { ease, shape } from '../lib/sunMoon';
  import { isDarkNow, setDark } from '../lib/theme';

  /** Sun to moon, or back, in milliseconds. */
  const LONG = 480;

  // How far the picture has turned when the eye first sees it: the steps before are too small.
  const SEEN = 0.04;

  let isDark = $state(isDarkNow());
  // Where the shape is: 0 the sun, 1 the moon.
  let at = $state(isDarkNow() ? 1 : 0);
  let frame = 0;

  const label = $derived(isDark ? 'Light mode' : 'Dark mode');

  // Moved from script, since Safari cannot animate the shape of a path in CSS. A press half way
  // turns it round from where it is. The page changes at the moment the picture starts to turn.
  function toggle() {
    cancelAnimationFrame(frame);
    isDark = !isDark;

    const from = at;
    const end = isDark ? 1 : 0;
    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCalm || from === end) {
      at = end;
      setDark(isDark);
      return;
    }

    const long = LONG * Math.abs(end - from);
    const start = performance.now();
    const tick = (now: number) => {
      const passed = Math.min(1, Math.max(0, now - start) / long);
      const turned = ease(passed);
      at = from + (end - from) * turned;
      if (turned >= SEEN && isDarkNow() !== isDark) setDark(isDark);
      if (passed < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
</script>

<button class={{ dark: isDark }} aria-label={label} title={label} onclick={toggle}>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={shape(at)} />
    <path
      class="rays"
      d="M12 2.5v1.75M12 19.75v1.75M2.5 12h1.75M19.75 12h1.75M5.28 5.28l1.24 1.24M17.48 17.48l1.24 1.24M5.28 18.72l1.24-1.24M17.48 6.52l1.24-1.24"
    />
  </svg>
</button>

<style>
  /* The rays spring out once the moon has started to fill, and spin in as the sun turns into it. */
  .rays {
    transform-box: view-box;
    transform-origin: 12px 12px;
    transition:
      transform 460ms cubic-bezier(0.34, 1.45, 0.55, 1) 120ms,
      opacity 200ms ease 120ms;
  }

  .dark .rays {
    transform: rotate(90deg) scale(0);
    opacity: 0;
    transition:
      transform 300ms cubic-bezier(0.5, 0, 0.75, 0),
      opacity 200ms ease 100ms;
  }
</style>
