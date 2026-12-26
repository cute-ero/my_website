// The app takes the site's light or dark, as it takes a device's, until the visitor taps its own
// sun-or-moon button. The site keeps its choice in localStorage, and a frame of the same site
// hears each change there.
const SITE_THEME = 'theme';
const APP_THEME = 'breader.theme.v1';
const DARK = '(prefers-color-scheme: dark)';

const isSiteDark = () => localStorage.getItem(SITE_THEME) === 'dark';

export function followSite() {
  localStorage.removeItem(APP_THEME);

  // What the app asks the device, answered for the site.
  const query = Object.defineProperties(new EventTarget(), {
    matches: { get: isSiteDark },
    media: { value: DARK },
  }) as MediaQueryList;
  const realQuery = window.matchMedia.bind(window);
  window.matchMedia = (asked) => (asked === DARK ? query : realQuery(asked));

  // Its styles ask the device too, but a theme named on the page goes first. The app takes the name
  // away while it follows the device, so it is put back.
  const root = document.documentElement;
  const name = () => {
    if (!root.dataset.theme) root.dataset.theme = isSiteDark() ? 'dark' : 'light';
  };
  name();
  new MutationObserver(name).observe(root, { attributeFilter: ['data-theme'] });

  addEventListener('storage', (event) => {
    if (event.key !== SITE_THEME) return;
    if (localStorage.getItem(APP_THEME) === null) delete root.dataset.theme;
    query.dispatchEvent(new Event('change'));
  });
}
