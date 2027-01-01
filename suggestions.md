# Suggestions Log

Suggestions from specialized professionals for improving the morousso.com marketing funnel.

---

[2026-12-31, 20:30 MST] [Conversion Copywriter]
[Hero Enhancements]
Consider adding a professional headshot of Mo to the right of the text on larger screens to increase trust and personal connection. Test alternative headlines such as "Stop Losing Control of Growth—Get Disciplined Leadership Results" or "Tucson's Executive Coach for CEOs Who Want Faster, Smarter Scaling". Add a subtle trust signal (e.g., "Helping leadership teams since 2001") under the micro-copy. Ensure the primary button has strong visual weight and consider a sticky mobile CTA for later steps.

[2026-12-31, 20:35 MST] [Conversion Copywriter]
Hero Copy and Design Refinements
Headline is strong and authentic; keep it. For higher conversion, experiment with a more direct benefit line under the headline or a 3-word power phrase. Add a small Messenger icon to the primary button for instant recognition. Once testimonials arrive, place one high-impact quote in the hero as a single line of social proof. Monitor click-through rate on the Messenger button as the key early metric.

[2026-12-31, 20:45 MST] [Social Proof Strategist]
[Social Proof Enhancements]
Once full recommendations are available, expand to 4–5 cards and prioritize coaching-era testimonials (post-HelioPower) for stronger relevance to current executive coaching positioning. Add a single short quote line in the hero fold for immediate social proof. Consider photo or LinkedIn profile links for recommenders if available. Test rotating or carousel format on mobile. Request permission to use full quotes and titles; offer to send recommenders a link to the live section. Track Messenger clicks originating from the social-proof section via the ref parameter.

[2026-12-31, 20:50 MST] [Social Proof Strategist]
[Prioritize Coaching Testimonials]
Request full LinkedIn recommendation texts from Mo and prioritize any post-2019 coaching-era ones. Supplement or replace solar-era quotes with public client testimonials from Activate Group (e.g., Andy Konopacki, CEO of VM3; Caleb Duncan, CEO of Pro Source Home Buyers) for stronger relevance to executive coaching outcomes. Place one ultra-short quote in the hero. Add LinkedIn profile links next to names where available.

[2026-12-31, 20:55 MST] [Brand Storyteller]
[About Section Authority Enhancements]
Add a professional headshot of Mo beside the bio text on desktop for stronger personal connection. Include a short list or icons of key credentials (University of Arizona, Scaling Up certified, Activate Group, Leadership Lab founder). Once books section is built, link the AI series mention to the books area. Consider a one-line client outcome or coaching result if approved. Soft LinkedIn CTA is present; test making it more prominent on mobile.

[2026-12-31, 21:05 MST] [Product Marketing Specialist]
[Books Section Enhancements]
Add official book cover images next to each card for visual recognition and trust (source from Amazon or Mo). Replace Zero to AI Hero search link with a confirmed direct ASIN once verified. Add a single series link or "Start with Book 1" callout. Consider a soft "Discuss which book fits your stage" line that routes back to Messenger. Track Amazon clicks separately but keep them secondary; prioritize Messenger ref parameters from this section. Test whether showing only the most relevant book (e.g., Freedom Machine or the Control book) for executive audiences improves focus.

[2026-12-31, 21:10 MST] [UX Conversion Designer]
[Conversation Funnel Optimizations]
Add a small Messenger icon to the sticky button and primary CTAs for instant visual recognition. Test a short delay before showing the sticky button on desktop (or hide on large screens if hero CTA is sufficient). Consider a lightweight chat-style micro-interaction or "Usually replies within X hours" trust line near contact options. If LinkedIn member ID is available, switch secondary links to direct messaging compose URLs. Track all channel clicks via UTM/ref parameters and prioritize Messenger as the primary success metric. On mobile, ensure sticky button does not obscure footer content permanently (current padding helps). Test A/B on contact section order or whether collapsing secondary options improves primary conversion.

[2026-12-31, 20:52 MST] [CRO Friction Specialist]
[Further Friction Reductions]
Add Messenger icon to nav primary and sticky for faster recognition. On desktop, consider collapsing secondary nav links into a "Contact" dropdown if space tightens. Test A/B of header primary text ("Message Mo" vs "Start Chat"). If LinkedIn member ID becomes available, replace profile links with direct messaging compose URLs. Track clicks from new nav and footer refs. Consider a one-line "Usually replies within a few hours" under header or contact. Hide sticky on large desktop if header + hero CTAs suffice, or delay its appearance.

[2026-12-31, 20:55 MST] [Analytics & Growth Lead]
[Measurement Implementation and Iteration Priorities]
Add a minimal analytics snippet (GA4 recommended for free event tracking; Plausible for privacy-first) to <head> of index.html. Instrument every conversation CTA with a click listener that fires event "cta_click" with parameters: channel (messenger/linkedin/email), placement (hero/nav/sticky/social-proof/about/books/contact/footer), and copy_variant. Add ?utm_source=website&utm_medium=cta&utm_campaign=conversation&utm_content=placement to LinkedIn and email links for consistency. Baseline: run 14 days of live traffic, rank placements by click volume and click-through rate (clicks / section views via scroll or intersection observer). Prioritize iteration on top 2–3 placements. Simple A/B: test three primary button copies on hero + sticky only ("Message Mo on Messenger", "Start a Chat with Mo", "Talk to Mo About Growth") using a cookie or query-param variant; declare winner after 100+ clicks or 2 weeks. Report weekly: total conversation starts (estimated from clicks), placement ranking, copy winner, and qualitative reply quality from Mo. Funnel is measurement-ready once snippet is live; next step is traffic and data collection.

[2026-12-31, 21:15 MST] [Analytics & Growth Lead]
[Next Measurement Priorities]
Immediate: Add GA4 (or Plausible) snippet + dataLayer/event listeners for cta_click on all primary/secondary/tertiary CTAs. Parameterize by channel, placement, and copy_variant. Run 14-day baseline after launch. Rank placements by clicks and estimated CTR. A/B test button copy only on hero, sticky, and nav (variants: "Message Mo on Messenger", "Let's Talk", "Get Coaching Insights"). Winner based on click rate then qualitative reply quality. Iterate top placements first. Weekly review of conversation start volume. Funnel is ready; measurement is the growth lever.

[2026-12-31, 21:25 MST] [Senior Front-End Developer]
[Resolved: Add Messenger icon to primary button / sticky for recognition]
Implemented inline SVG Messenger icons on all primary Messenger CTAs (hero, section groups, contact, sticky) and updated button display to inline-flex for proper alignment. Data attributes added for future tracking listeners. Files changed: index.html, style.css.

[2026-12-31, 21:30 MST] [Senior Front-End Developer]
[Resolved: Messenger icon on nav primary / reply-time trust line]
Added inline Messenger SVG to the fixed header primary link and updated CSS for alignment. Enhanced contact micro-copy with “usually within a few hours” trust signal. Files changed: index.html, style.css.

[2026-12-31, 21:51 MST] [Project Owner / Content Guard]
[Testimonials Carousel via DOM + original text rule]
All six original LinkedIn recommendations are now in `testimonials.json` and must never be modified (see README Rules). Suggestion for developer: load `testimonials.json` via fetch (or inline script) and use DOM manipulation to render a carousel (or rotating cards) in the `#social-proof` section so all six original texts can be shown without cluttering the fold. Keep exact recommendation body text; only layout and navigation chrome may change. Prefer simple prev/next or auto-advance with pause-on-hover; ensure keyboard and screen-reader access. Do not truncate or paraphrase quotes when building the carousel.

[2026-12-31, 22:05 MST] [Senior Front-End Developer]
[Resolved: Testimonials Carousel via DOM + original text rule]
Implemented accessible carousel that fetches testimonials.json and renders all six original recommendation texts exactly as stored (no truncation or paraphrase). Includes prev/next controls, dots, auto-advance with pause-on-hover/focus, keyboard arrows, and LinkedIn profile links on names. Files changed: index.html, style.css.
