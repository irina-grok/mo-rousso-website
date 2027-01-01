# morousso.com

Website project for **Mo Rousso** — Tucson's Top Executive Coach and Published Author.

This marketing funnel site is designed to drive high-intent conversations with Mo. The primary conversion goal is getting visitors to message him directly on social media (Facebook Messenger and LinkedIn), with email as a secondary option.

---

## Rules

1. **Testimonials must remain original and unmodified.**  
   Do not shorten, paraphrase, edit, or alter the wording of any LinkedIn recommendation (or other client testimonial). Use the exact text stored in `testimonials.json`. Attribution (name, title, relationship, date) may be shown, but the recommendation body itself is immutable.  
   Source of truth: `testimonials.json` and [Mo’s LinkedIn recommendations](https://www.linkedin.com/in/morousso/details/recommendations/?detailScreenTabIndex=0).

2. Primary conversion path is conversation (Messenger first, then LinkedIn, then email)—not book sales.

3. Prefer one-click messaging links over forms.

---

## Strategy Overview

**Goal:** Maximize direct conversations with Mo.

**Primary CTA hierarchy:**
1. **Message on Facebook Messenger** (easiest, highest response rate)
2. **Connect / Message on LinkedIn**
3. **Email** (fallback)

Books are featured with working Amazon links as trust-builders and secondary value, not the main conversion path.

Testimonials are pulled from Mo's LinkedIn recommendations to build social proof and **must stay original**.

---

## Step-by-Step Implementation Strategy

### 1. Hero Section — Immediate Clarity + Primary CTA
- Position Mo as **"Tucson's Top Executive Coach and Published Author"**
- Short, benefit-focused headline (e.g., clarity, leadership, results)
- Prominent primary button: **"Message Mo on Messenger"** linking to Facebook Messenger (`https://m.me/...`)
- Secondary button: **"Connect on LinkedIn"**
- Keep the fold clean — one clear action

### 2. Social Proof Early
- Feature 3–5 strong testimonials from [Mo's LinkedIn recommendations](https://www.linkedin.com/in/morousso/details/recommendations/?detailScreenTabIndex=0)
- Use real names, titles, and **original, unmodified** quotes
- Place this section immediately after the hero so visitors feel trust before scrolling further
- Full set lives in `testimonials.json` for carousel or expansion

### 3. About / Authority Section
- Brief bio reinforcing executive coaching expertise and Tucson roots
- Highlight published books as proof of thought leadership
- Soft CTA again: "Prefer LinkedIn? Message Mo there"

### 4. Books Section (Secondary Value)
- Showcase Mo's books with **working Amazon links**
- Short descriptions focused on outcomes for the reader
- Do not make book purchase the main goal — treat it as credibility and optional next step

### 5. Clear Conversation CTAs Throughout
- Sticky or floating "Message Mo" button on mobile
- Multiple contact options on a dedicated Contact / Start a Conversation page:
  - Facebook Messenger (primary)
  - LinkedIn messaging
  - Email
- Use action-oriented language: "Start a conversation", "Message Mo", "Let's talk"

### 6. Reduce Friction
- Avoid long forms as the default path
- Prefer one-click messaging links
- Make contact methods visible in the footer and header

### 7. Measurement & Iteration
- Track clicks on Messenger and LinkedIn buttons
- Monitor which CTA placement converts best
- A/B test button copy ("Message Mo" vs "Let's Talk" vs "Get Coaching Insights")

---

## Current Architecture

Single-page static site:
- `index.html` — full markup with semantic sections: fixed header nav (with Messenger icon), hero, social-proof (testimonials carousel), about, books, contact, footer, and sticky floating CTA. Includes inline script for cta_click event listeners and testimonials carousel (fetches testimonials.json).
- `style.css` — all styles (responsive layouts, fixed header, sticky CTA, cards, buttons, focus states, nav icon alignment, carousel controls).
- `testimonials.json` — **source of truth** for all LinkedIn recommendations (original, unmodified text). Six recommendations stored; all six rendered via carousel in the social-proof section.
- Markdown logs: `progress.md`, `issues.md`, `suggestions.md`.
- No build step, no external assets currently; icons are inline SVGs. All conversation links are direct (m.me, LinkedIn profile, mailto). Tracking foundation is client-side and ready for analytics snippet.

## Reference Links

- **Messenger (primary):** https://m.me/61575868675549 (with placement-specific `?ref=website-*` parameters)
- **LinkedIn profile:** https://www.linkedin.com/in/morousso/
- **LinkedIn recommendations source:** https://www.linkedin.com/in/morousso/details/recommendations/?detailScreenTabIndex=0
- **Email:** mailto:mo.rousso@gmail.com
- **Amazon books:**
  - Let AI Do It: https://www.amazon.com/dp/B0DY7TJPSG
  - How to Build an AI-Powered Business (2nd Ed): https://www.amazon.com/dp/B0GJPCKHCW
  - Freedom Machine: https://www.amazon.com/dp/B0F2Z5RDNB
  - Zero to AI Hero: https://www.amazon.com/dp/B0FHY769ZH

## Implementation Progress by Step

1. **Hero Section** — Complete. Live benefit-focused headline, primary Messenger CTA with icon, secondary LinkedIn, clean fold.
2. **Early Social Proof** — Complete. Testimonials section immediately after hero with accessible carousel of all six original LinkedIn recommendations (loaded from `testimonials.json`).
3. **About / Authority Section** — Complete. Concise bio with Tucson roots, HelioPower experience, Leadership Lab, and books mention; soft LinkedIn CTA.
4. **Books Section** — Complete. Four outcome-focused cards with working Amazon links; treated as secondary.
5. **Clear Conversation CTAs** — Complete. Sticky Message Mo button, dedicated Contact section with three channels, repeated CTAs throughout.
6. **Reduce Friction** — Complete. Fixed top nav (with icon) and footer with one-click Messenger/LinkedIn/Email links; no forms.
7. **Measurement & Iteration** — Partially complete. Unique ref parameters, data-channel/data-placement attributes, and client-side cta_click listeners in place (push to dataLayer). Full analytics snippet pending Mo's measurement ID.

---

## Success Metric

The site succeeds when more qualified visitors start a conversation with Mo on Messenger or LinkedIn — not when they simply browse or buy a book.

Focus every page and section on making that first message as easy and natural as possible.
