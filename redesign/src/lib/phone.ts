import { MediaQuery } from 'svelte/reactivity';

/** Whether the page has its phone layout: on every screen the wide one does not fit on. The stylesheets
    ask the same question in the same words (phone.test.ts). */
export const isPhone = new MediaQuery('(width < 62rem), (height < 35rem)');
