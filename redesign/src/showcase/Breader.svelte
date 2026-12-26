<script lang="ts">
  import Diagram from '../diagrams/Diagram.svelte';
  import { BREADER_PLAN } from '../diagrams/plans';
  import Go from '../site/Go.svelte';
  import Window from './Window.svelte';
</script>

<Window>
  <div class="inside">
    <h1>Breader</h1>
    <video src="/media/breader-immersive.mp4" poster="/media/breader-immersive-poster.webp" aria-label="Reading a book in Breader" autoplay muted loop playsinline></video>
    <img src="/media/breader-library.webp" alt="A shelf of books in Breader" />
    <div class="diagram box"><Diagram plan={BREADER_PLAN} /></div>
  </div>

  {#snippet over()}
    <div class="note">
      <p><strong>10,000</strong> readers</p>
      <p>An immersive e-reader for books and manga. Free and open source.</p>
    </div>
    <div class="open"><Go href="https://breader.site" name="Open Breader" /></div>
  {/snippet}
</Window>

<style>
  .inside {
    display: grid;
    grid-template: 3rem minmax(0, 1fr) / auto auto 1fr;
    gap: 1.5rem;
    min-height: 0;
    padding: 2rem 2.5rem 2.75rem;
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
    color: var(--page);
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
