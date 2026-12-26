// The site is light until the button is pressed. The choice is kept on this device, and index.html
// reads it too, before the first paint.
const KEY = 'theme';

export function isDarkNow(): boolean {
  return document.documentElement.dataset.theme === 'dark';
}

export function setDark(isDark: boolean) {
  const theme = isDark ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // The browser keeps nothing for this site, so the choice lasts until the page is closed.
  }
}
