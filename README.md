# Martial Arts Co. — Website

## How to jump in

⭐ To view the site: open `index.html` in a browser (Chrome/Edge/Firefox — no build step, no server needed).

⭐ To edit the code: open this folder in your editor (VS Code recommended).

## Structure

```
index.html          Home — hero carousel + landing sections
martial.html         Disciplines, programs, events, coaches, gallery, membership
shop.html            Product grid, filters, search, wishlist, cart
news.html            Dojo journal — featured/latest articles, newsletter

css/
  reset.css          (unchanged from original)
  tokens.css         Design tokens — colors, type, radius, shadow, motion
  global.css         Base layer, layout primitives, ghost-heading component
  animations.css     Reusable keyframes + scroll-reveal system
  components.css     Header, dropdown, search overlay, buttons, cards, footer
  home.css / martial.css / shop.css / news.css   Page-specific layout

js/
  search-data.js     Static search index (pages, disciplines, products, articles)
  animations.js      Scroll-reveal + animated counters (IntersectionObserver)
  nav.js             Header scroll state, profile dropdown, mobile menu, toasts
  search.js          Search overlay logic + keyboard shortcuts (⌘K / "/")
  carousel.js         Hero carousel engine
  shop.js            Category filter, sort, pagination, wishlist, cart drawer
  news.js            Article category filter + newsletter demo

assets/              Original images/icons + generated product, avatar, gallery, and news-cover SVG tiles
```

## Notes on this build

- **No backend.** Cart, wishlist, and newsletter subscribe are all in-memory demo
  state — they reset on page reload. This is intentional; no localStorage is used.
- **Product photography.** There was no photo library to pull from, so the shop,
  gallery, and article covers use hand-built SVG illustration tiles in the same
  color system as the rest of the site, rather than stock photography.
- **Responsiveness.** The original hero sections were pixel-absolute exports
  (fixed canvas, non-responsive). They were rebuilt with a flexible grid layout
  that keeps the same palette, type, and "red-dot schematic callout" motif, but
  reflows properly from 360px mobile up through ultra-wide desktop.
- **Motion** respects `prefers-reduced-motion` throughout — autoplay, reveals,
  and float/parallax effects are disabled or shortened automatically.
