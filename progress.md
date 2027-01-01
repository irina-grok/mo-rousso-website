# Progress Log

Updates from specialized professionals developing the morousso.com marketing funnel.

---

[2026-12-31, 22:10 MST] [Front-End / UX]
[Long testimonials + source note + photo fields]
Restored full index.html funnel after placeholder corruption. Testimonials carousel loads original wording from testimonials.json. Quotes over 30 words show a highlighted inline **more…** control that expands the full recommendation on the card (and **less** to collapse). Source note about LinkedIn / testimonials.json is HTML-commented only so visitors never see it. Added optional `photo` field per testimonial; when empty, card shows initials avatar. LinkedIn CDN profile image URLs are not publicly stable without auth—photo fields left empty for now; drop a stable image URL into `photo` when available.

[2026-12-31, 22:25 MST] [Senior JavaScript Developer]
[js/ modules + reusable card truncate + architecture.md]
Created `js/` folder. `js/utils.js` exposes `MoUtils.truncateCardText` and `MoUtils.attachExpandableText` for any card type (default 30-word preview). `js/testimonials.js` populates `#testimonials-carousel` via DOM APIs, loads `testimonials.json`, and calls utils for expand/collapse. `js/main.js` boots testimonials and CTA `dataLayer` tracking. Inline script removed from `index.html`. Documented structure and function map in `architecture.md`.

[2026-12-31, 22:45 MST] [Senior JavaScript Developer]
[Resolved: Testimonials did not load — moved JSON to db/]
Moved `testimonials.json` to `db/testimonials.json` and updated `DATA_URL` in `js/testimonials.js` to `db/testimonials.json` so the carousel fetches the new path. Updated file structure in `architecture.md` and `README.md`. Original LinkedIn recommendation text unchanged. Root file removed. Files changed: db/testimonials.json (new), js/testimonials.js, architecture.md, README.md; deleted root testimonials.json.
