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

## Page sections

| Section | Purpose |
|---------|---------|
| **Hero** | Position Mo; primary Messenger CTA + LinkedIn |
| **Social proof** | Carousel of original LinkedIn recommendations from `db/testimonials.json` |
| **About** | Authority bio (Tucson / UA, HelioPower, Leadership Lab, books) + soft LinkedIn CTA |
| **Books** | Four AI-for-small-business titles with working Amazon links and cover images from `db/books.json` |
| **Contact** | Messenger / LinkedIn / Email side by side |
| **Nav + sticky + footer** | One-click messaging from anywhere |

---

## Repository layout

```
mo-rousso-website/
├── index.html           # Markup + CTAs (no business logic)
├── style.css            # Layout and components
├── db/
│   ├── testimonials.json # LinkedIn recommendations (do not alter wording)
│   └── books.json        # Book titles, descriptions, Amazon links, cover images
├── architecture.md      # JS structure and function reference
├── progress.md          # Implementation log
├── issues.md            # Open / resolved issues
├── suggestions.md       # Improvement ideas
├── README.md            # This file
└── js/
    ├── utils.js         # Shared card truncate/expand (MoUtils)
    ├── testimonials.js  # DOM carousel from JSON (MoTestimonials)
    ├── books.js         # DOM books grid from JSON (MoBooks)
    └── main.js          # Boot + CTA dataLayer tracking
```

Script load order is fixed: **utils → testimonials → books → main**. Details: [architecture.md](./architecture.md).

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

## Contact links (configured)

| Channel | URL |
|---------|-----|
| Messenger | `https://m.me/61575868675549` |
| LinkedIn | `https://www.linkedin.com/in/morousso/` |
| Email | `mo.rousso@gmail.com` |

Confirm Messenger Page chat is enabled and the email is monitored before treating this as production-ready.

---

## Related docs

- [architecture.md](./architecture.md) — JS modules and APIs
- [progress.md](./progress.md) — what shipped
- [issues.md](./issues.md) — known gaps
- [suggestions.md](./suggestions.md) — backlog ideas
