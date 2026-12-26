<script lang="ts">
  import Diagram from '../diagrams/Diagram.svelte';
  import { BREADER_PLAN } from '../diagrams/plans';
  import Go from '../site/Go.svelte';
</script>

<!-- A project is a window standing on five blocks of color. -->
<section>
  <i class="gold" style:inset="0 66% 50% 0"></i>
  <i class="ink" style:inset="0 33% 50% 34%"></i>
  <i class="red" style:inset="0 0 50% 67%"></i>
  <i class="red" style:inset="50% 58% 0 0"></i>
  <i class="gold" style:inset="50% 0 0 42%"></i>

  <div class="window">
    <h1>Breader</h1>
    <video src="/media/breader-immersive.mp4" poster="/media/breader-immersive-poster.webp" aria-label="Reading a book in Breader" autoplay muted loop playsinline></video>
    <img src="/media/breader-library.webp" alt="A shelf of books in Breader" />
    <div class="diagram box"><Diagram plan={BREADER_PLAN} /></div>
  </div>

  <div class="note">
    <p><strong>10,000</strong> readers</p>
    <p>An immersive e-reader for books and manga. Free and open source.</p>
  </div>

  <div class="open"><Go href="https://breader.site" name="Open Breader" /></div>
</section>

<style>
  section {
    position: relative;
    width: calc(var(--cell) * 34);
    height: calc(var(--cell) * 18.5);
    margin: calc(var(--cell) * 2.5) auto calc(var(--cell) * 1.5);
  }

  i {
    position: absolute;
    border-radius: 1.75rem;
    corner-shape: squircle;
  }

  .gold {
    background: var(--gold);
  }

  .ink {
    background: var(--ink);
  }

  .red {
    background: var(--red);
  }

  .window {
    position: absolute;
    inset: var(--cell) calc(var(--cell) * 1.5) calc(var(--cell) * 1.25);
    display: grid;
    grid-template: 3rem minmax(0, 1fr) / auto auto 1fr;
    gap: 1.5rem;
    padding: 2rem 2.5rem 2.75rem;
    background: var(--white);
    background-clip: padding-box;
    border: 0.5rem solid color-mix(in srgb, var(--white) 55%, transparent);
    border-radius: 2.5rem;
    corner-shape: squircle;
  }

  h1 {
    grid-column: 1 / -1;
    font-size: var(--size-head);
    letter-spacing: -0.05em;
  }

  video,
  img {
    display: block;
    height: 100%;
    aspect-ratio: 0.47;
    object-fit: cover;
    object-position: top;
    border-radius: var(--corner-md);
    corner-shape: squircle;
  }

  .diagram {
    align-self: end;
    height: 24rem;
    margin-left: 1.5rem;
    padding: 1.5rem;
    border-radius: var(--corner-md);
  }

  .note {
    position: absolute;
    top: calc(var(--cell) * 0.5);
    right: calc(var(--cell) * 0.5);
    display: grid;
    align-content: space-between;
    width: 22rem;
    height: 8.5rem;
    padding: 1.25rem 1.5rem;
    color: var(--white);
    background: var(--ink);
    border-radius: 1.75rem;
    corner-shape: squircle;
  }

  strong {
    font-size: var(--size-head);
    line-height: 1;
    letter-spacing: -0.05em;
  }

  /* The button sits on the edge of the window. */
  .open {
    position: absolute;
    bottom: calc(var(--cell) * 1.25);
    left: 50%;
    translate: -50% 50%;
  }
</style>
