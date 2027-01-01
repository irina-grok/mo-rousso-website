# morousso.com

Marketing funnel site for **Mo Rousso** — Tucson's Top Executive Coach and Published Author.

**Goal:** Maximize high-intent conversations with Mo. Success is measured by messages started (Messenger / LinkedIn / email), not pageviews or book clicks alone.

---

## Conversion hierarchy

1. **Facebook Messenger** (primary) — `https://m.me/61575868675549`
2. **LinkedIn** — [linkedin.com/in/morousso](https://www.linkedin.com/in/morousso/)
3. **Email** — `mailto:mo.rousso@gmail.com`

Books (Amazon links) and LinkedIn recommendations support trust and authority. They are secondary to starting a conversation.

---

## Current Architecture

Single-page static site (no build step). Markup in `index.html`, styles in `style.css`, data in `db/`, logic modularized in `js/`.

**Files:**
- `index.html` — page shell with sections (hero, social-proof, about, books, contact), fixed nav, sticky Messenger CTA, footer. No inline business logic.
- `style.css` — layout, hero, cards, carousel, books, sticky CTA, a11y focus styles.
- `db/testimonials.json` — original LinkedIn recommendations (do not edit wording).
- `db/books.json` — book titles, descriptions, Amazon URLs, optional coverImage.
- `js/utils.js` — shared helpers (`MoUtils.truncateCardText`, `attachExpandableText`, etc.).
- `js/testimonials.js` — DOM carousel from JSON (`MoTestimonials`).
- `js/books.js` — DOM books grid from JSON (`MoBooks`).
- `js/main.js` — boot (inits modules + CTA `dataLayer` tracking).
- `architecture.md` — full JS reference.
- Logs: `progress.md`, `issues.md`, `suggestions.md`.

**Sections present:** Hero (primary Messenger + LinkedIn), Social Proof (carousel of 6 original LinkedIn recs), About (authority bio + soft LinkedIn), Books (4 cards with Amazon links + covers where available), Contact (Messenger / LinkedIn / Email), fixed nav + sticky Messenger + footer.

Script load order: `utils.js` → `testimonials.js` → `books.js` → `main.js`.

---

## Reference Links

| Purpose | URL |
|---------|-----|
| Messenger (primary) | `https://m.me/61575868675549` |
| LinkedIn profile | `https://www.linkedin.com/in/morousso/` |
| LinkedIn recommendations source | `https://www.linkedin.com/in/morousso/details/recommendations/?detailScreenTabIndex=0` |
| Let AI Do It (Amazon) | `https://www.amazon.com/dp/B0DY7TJPSG` |
| How to Build an AI-Powered Business (Amazon) | `https://www.amazon.com/dp/B0GJFWH4YQ` |
| Freedom Machine (Amazon) | `https://www.amazon.com/dp/B0F2Z5RDNB` |
| Zero to AI Hero (Amazon) | `https://www.amazon.com/dp/B0FHY769ZH` |
| Email | `mailto:mo.rousso@gmail.com` |

---

## Implementation Progress by Step

1. **Hero Section** — Complete. Benefit-focused hero with primary Messenger CTA (icon + link) and secondary LinkedIn; clean fold.
2. **Early Social Proof** — Complete. Accessible carousel loads all six original unmodified LinkedIn recommendations from `db/testimonials.json` (expand/collapse for long quotes, initials avatar fallback).
3. **About / Authority Section** — Complete. Concise bio (Tucson/UA roots, HelioPower, Leadership Lab, books) with soft LinkedIn CTA and repeated Messenger CTAs.
4. **Books Section** — Partially complete. Dynamic cards from `db/books.json` with working Amazon links and high-res covers for two titles; remaining two covers pending stable image URLs. Secondary to conversation CTAs.
5. **Clear Conversation CTAs** — Complete. Sticky/floating Message Mo button, dedicated Contact section (Messenger primary, LinkedIn, Email), action-oriented language, repeated CTAs with Messenger icons.
6. **Reduce Friction** — Complete. Fixed top nav with one-click Message Mo / LinkedIn / Email; enhanced footer with three contact methods; layout adjusted for fixed header.
7. **Measurement & Iteration** — Partially complete. Client-side `cta_click` listeners push to `dataLayer` (channel/placement/copy_variant). Full GA4/Plausible snippet still requires measurement ID. Event naming and A/B plan documented.

---

## Rules

### Testimonials

- Source: [LinkedIn recommendations](https://www.linkedin.com/in/morousso/details/recommendations/?detailScreenTabIndex=0)
- **Original wording only** — do not shorten, paraphrase, or edit recommendation text in `db/testimonials.json`
- Long quotes are truncated in the UI only (30-word preview + **more…** via `MoUtils.attachExpandableText`)
- Optional `photo` URLs; missing photo → initials avatar

### Positioning

- Always present Mo as **Tucson's Top Executive Coach and Published Author**
- Prefer one-click messaging over forms

---

## Local preview

Static files only. From the repo root:

```bash
# Python
python3 -m http.server 8080

# or Node
npx serve .
```

Open `http://localhost:8080`. `fetch('db/testimonials.json')` and `fetch('db/books.json')` require a local server (not `file://`).

---

## Tracking

- Links use `data-channel` and `data-placement`
- `js/main.js` pushes `cta_click` events to `window.dataLayer` when present
- Insert GA4 / Plausible (or GTM) in `<head>` when a measurement ID is available
- Messenger URLs include `?ref=website-*` placement hints

---

## Related docs

- [architecture.md](./architecture.md) — JS modules and APIs
- [progress.md](./progress.md) — what shipped
- [issues.md](./issues.md) — known gaps
- [suggestions.md](./suggestions.md) — backlog ideas
