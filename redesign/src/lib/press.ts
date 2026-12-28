import type { Point } from './dots';

/** Where on the screen a link was pressed. With the keyboard that is the middle of it. */
export function pressOf(event: MouseEvent, link: Element): Point {
  const isKey = event.detail === 0;
  if (!isKey) return { x: event.clientX, y: event.clientY };
  const { left, top, width, height } = link.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
}
