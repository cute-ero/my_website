/** Where a click leads when that is another page of this site. Such a page opens without loading the
    whole site again, so the music plays on. Every other click is the browser's own. */
export function innerAddress(event: MouseEvent): string | undefined {
  const hasKey = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (event.defaultPrevented || event.button !== 0 || hasKey) return undefined;

  const link = (event.target as Element).closest('a');
  if (!link || link.target || link.origin !== location.origin) return undefined;

  // Home and the showcase are one page for the browser, and it goes from place to place on it by itself.
  if (link.hash && link.pathname === '/' && location.pathname === '/') return undefined;
  return link.pathname + link.hash;
}
