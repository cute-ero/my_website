# What a good phone layout needs

Collected on 2026-12-31 for the phone pages. Every rule has its source.

## Rules

- A target is at least 24 by 24px ([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)),
  better 44 ([Apple](https://developer.apple.com/design/human-interface-guidelines/accessibility)) or 48
  ([Android](https://support.google.com/accessibility/android/answer/7101858)). The pages use 48 for rows and links.
- Everything a swipe or a drag does, one tap can do too
  ([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)).
- Few links stay in sight. Hidden menus are used far less
  ([Nielsen Norman](https://www.nngroup.com/articles/hamburger-menus/)).
- The page scrolls by itself and is never pulled by script on a phone
  ([Nielsen Norman](https://www.nngroup.com/articles/scrolljacking-101/)).
- What has to fit on one screen is measured in `svh`, which leaves room for the browser's own bars
  ([web.dev](https://web.dev/blog/viewport-units)).
- Largest picture within 2.5s, an answer to a press within 200ms, layout shift under 0.1
  ([web.dev](https://web.dev/articles/vitals)).
- Order things in the HTML, not with CSS `order`: screen readers and the keyboard follow the HTML
  ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/order)).

## Found on today's phone layout

- No project is on the first screen of home, and the floating links lie over rows.
- The contact icons are 42px, a little under Apple's 44.
- `Home.svelte` and `Scratchpad.svelte` use CSS `order`.
- `App.svelte` and `Play.svelte` need `scrollend`, which iPhones have only since Safari 26.2.
- An iPhone's own swipe back already moves the page, and our turn moves it once more. The browser says so in
  [`hasUAVisualTransition`](https://developer.mozilla.org/en-US/docs/Web/API/PopStateEvent/hasUAVisualTransition).
