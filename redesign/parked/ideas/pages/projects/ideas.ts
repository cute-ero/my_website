import { FULL_HEIGHT, FULL_WIDTH } from '../idea';
import type { Idea } from '../idea';
import Mini1 from './idea1/Mini.svelte';
import Page1 from './idea1/Page.svelte';
import Mini2 from './idea2/Mini.svelte';
import Page2 from './idea2/Page.svelte';
import Mini3 from './idea3/Mini.svelte';
import Page3 from './idea3/Page.svelte';

// The spiral keeps its 16 by 10 shape and always leaves 300px beside it for the words.
const SPIRAL_HEIGHT = 'min(100cqh - var(--dock) - 136px, (100cqw - 540px) / 1.6)';

export const IDEAS: Idea[] = [
  {
    name: 'Spiral',
    Mini: Mini1,
    Page: Page1,
    width: `calc(${SPIRAL_HEIGHT} * 1.6 + 460px)`,
    height: `calc(${SPIRAL_HEIGHT} + 96px)`,
  },
  {
    name: 'Books',
    Mini: Mini2,
    Page: Page2,
    width: `min(${FULL_WIDTH}, 1440px)`,
    height: `min(${FULL_HEIGHT}, 760px)`,
  },
  {
    name: 'Pieces',
    Mini: Mini3,
    Page: Page3,
    width: `min(${FULL_WIDTH}, 1360px)`,
    height: `min(${FULL_HEIGHT}, 720px)`,
  },
];
