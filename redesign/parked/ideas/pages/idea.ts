import type { Component } from 'svelte';

// One idea for a page. `Mini` is its small picture on home, which becomes the nav.
// `Page` is what the white card shows. The card has one size per idea, and never
// changes it because of what is inside.
export interface Idea {
  name: string;
  Mini: Component;
  Page: Component;
  width: string;
  height: string;
}

// The most room a card may take above the nav.
export const FULL_WIDTH = 'calc(100cqw - 80px)';
export const FULL_HEIGHT = 'calc(100cqh - var(--dock) - 40px)';
