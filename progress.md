# Progress Log

Updates from specialized professionals developing the morousso.com marketing funnel.

---

[2026-12-31, 22:10 MST] [Front-End / UX]
[Long testimonials + source note + photo fields]
Restored full index.html funnel after placeholder corruption. Testimonials carousel loads original wording from testimonials.json. Quotes over 30 words show a highlighted inline **more…** control that expands the full recommendation on the card (and **less** to collapse). Source note about LinkedIn / testimonials.json is HTML-commented only so visitors never see it. Added optional `photo` field per testimonial; when empty, card shows initials avatar. LinkedIn CDN profile image URLs are not publicly stable without auth—photo fields left empty for now; drop a stable image URL into `photo` when available.
