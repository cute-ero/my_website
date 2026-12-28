import { FULL_HEIGHT, FULL_WIDTH } from '../idea';
import type { Idea } from '../idea';
import Mini1 from './idea1/Mini.svelte';
import Page1 from './idea1/Page.svelte';
import Mini2 from './idea2/Mini.svelte';
import Page2 from './idea2/Page.svelte';
import Mini3 from './idea3/Mini.svelte';
import Page3 from './idea3/Page.svelte';

export const IDEAS: Idea[] = [
  { name: 'Torn', Mini: Mini1, Page: Page1, width: FULL_WIDTH, height: FULL_HEIGHT },
  { name: 'Flyer', Mini: Mini2, Page: Page2, width: FULL_WIDTH, height: FULL_HEIGHT },
  { name: 'Fold', Mini: Mini3, Page: Page3, width: FULL_WIDTH, height: FULL_HEIGHT },
];
