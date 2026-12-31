// Every picture on this page is the link to its project. The first press only brings the
// picture forward, a press on the open one follows the link. The second half of a double
// click does nothing, so nobody lands in a new tab by accident.
// Returns true when the browser should follow the link.
export function opensLink(event: MouseEvent, isOpen: boolean) {
  const isDoubleClick = event.detail > 1;
  if (isOpen && !isDoubleClick) return true;
  event.preventDefault();
  return false;
}
