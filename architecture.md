# Architecture — morousso.com marketing funnel

Static site focused on conversation CTAs (Messenger primary, LinkedIn secondary, email tertiary). Books and social proof support trust; they are not the primary conversion path.

---

## File structure

```
mo-rousso-website/
├── index.html              # Page shell: sections, CTAs, script tags (no business logic inline)
├── style.css               # Layout, hero, cards, carousel, sticky CTA, a11y focus
├── db/
│   ├── testimonials.json   # Source of truth for LinkedIn recommendations (do not alter wording)
│   └── books.json          # Book data with Amazon links and cover images
├── architecture.md         # This document
├── README.md
├── progress.md / issues.md / suggestions.md
└── js/
    ├── utils.js            # Shared helpers (card text truncate/expand, escape, initials)
    ├── testimonials.js     # Fetch JSON + DOM-build carousel; uses MoUtils
    ├── books.js            # Fetch JSON + DOM-build books grid with covers
    └── main.js             # Bootstrap: init testimonials + books, CTA dataLayer tracking
```

---

## Script load order (`index.html`)

1. **`js/utils.js`** — defines `window.MoUtils`
2. **`js/testimonials.js`** — defines `window.MoTestimonials` (requires `MoUtils`)
3. **`js/books.js`** — defines `window.MoBooks`
4. **`js/main.js`** — calls `MoTestimonials.init()`, `MoBooks.init()` and binds global click tracking

Scripts are classic (non-module) files so they work on plain static hosting without a bundler.

---

## Functions overview

### `js/utils.js` → `window.MoUtils`

| Function | Purpose |
|----------|---------|
| `wordCount(str)` | Whitespace token count |
| `escapeHtml(str)` | Escape `& < > \" '` for safe string insertion |
| `initialsFromName(name)` | Up to 2-letter avatar fallback |
| `truncateCardText(text, maxWords?)` | Returns `{ short, full, needsMore, wordCount }`. Default **30** words. Reusable for any long card body (testimonials, books, FAQ, etc.) |
| `attachExpandableText(textEl, options?)` | DOM expand/collapse on a text element: **more…** / **less**, `data-full` preserved, optional `onToggle`. Options: `maxWords`, labels, CSS class names |

**Design intent:** truncation lives only in utils so testimonials are not the only consumer. Other sections can call the same API on any `.card-text` node.

### `js/testimonials.js` → `window.MoTestimonials`

| Function | Purpose |
|----------|---------|
| `init(options?)` | `fetch('db/testimonials.json')`, clear `#testimonials-carousel`, mount carousel |
| `createCard(t, onToggleExpand?)` | Build one card with DOM APIs (avatar/photo, LinkedIn name link, quote). Calls **`MoUtils.attachExpandableText`** for long quotes |
| `mountCarousel(root, items)` | Prev/next, dots, 8s auto-advance, pause on hover / while expanded |

**Connections:**

- Data: `db/testimonials.json` (`testimonials[]` with `name`, `headline`, `linkedin`, `photo`, `text`, …)
- Utils: `initialsFromName`, `attachExpandableText` (preview word limit 30)
- Mount: `#testimonials-carousel` inside `#social-proof`

### `js/books.js` → `window.MoBooks`

| Function | Purpose |
|----------|---------|
| `init(options?)` | `fetch('db/books.json')`, clear `#books-grid`, mount cards |
| `createCard(book)` | Build one book card with optional cover `<img>`, title, description, Amazon link |

**Connections:**

- Data: `db/books.json` (`books[]` with `title`, `description`, `amazonUrl`, `coverImage`, …)
- Mount: `#books-grid` inside `#books`

### `js/main.js`

| Behavior | Purpose |
|----------|---------|
| `bindCtaTracking()` | Document-level click on `[data-channel]` → `dataLayer.push({ event: 'cta_click', channel, placement, copy_variant })` |
| `boot()` | On `DOMContentLoaded` (or immediately if already ready): tracking + `MoTestimonials.init()` + `MoBooks.init()` |

---

## Testimonials rules

- Recommendation **text must remain original** (see `db/testimonials.json` `rule` field).
- Long bodies are only *visually* truncated in the UI via utils; full string stays in `data-full` / JSON.
- Source note in HTML is an HTML comment only (not shown to visitors).

---

## Extending card truncation

Example for another section:

```js
var el = document.querySelector('.book-card .long-blurb');
MoUtils.attachExpandableText(el, { maxWords: 40, moreLabel: 'more…', lessLabel: 'less' });
```

Or compute preview without binding UI:

```js
var preview = MoUtils.truncateCardText(fullCopy, 30);
if (preview.needsMore) { /* custom UI */ }
```
