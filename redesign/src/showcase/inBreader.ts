import css from './inBreader.css?inline';

const LIVE = 'https://breader.site';

// The windows that take a new book: the one of the + button, and the one all other ways lead to.
const ADD = /^Add( a book| books| manga)?$/;

function leadToLive(dialog: Element) {
  const app = dialog.ownerDocument;
  const words = app.createElement('p');
  words.textContent = 'Open the live site to fully experience Breader.';
  const link = app.createElement('a');
  link.className = 'btn btn-primary';
  link.href = LIVE;
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.textContent = 'breader.site';

  const live = app.createElement('div');
  live.className = 'live';
  live.append(words, link);
  dialog.classList.add('live-only');
  dialog.append(live);
}

/** Changes what the showcase needs different in Breader's page, whose own files stay as they are. */
export function changeBreader(app: Document) {
  const style = app.createElement('style');
  style.textContent = css;
  app.head.append(style);

  const look = () => {
    for (const dialog of app.querySelectorAll('[role="dialog"]:not(.live-only)')) {
      if (ADD.test(dialog.getAttribute('aria-label') ?? '')) leadToLive(dialog);
    }
  };
  new MutationObserver(look).observe(app.body, { childList: true, subtree: true });
}
