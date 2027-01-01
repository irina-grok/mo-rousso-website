# Issues Log

Issues identified during development of the morousso.com marketing funnel.

---

[2026-12-31, 20:45 MST] [Social Proof Strategist]
[Limited Public LinkedIn Recommendations]
Public LinkedIn profile shows only two full recommendations (Scott Gordon and Inderpreet Wadhwa). Profile states "7 people have recommended Mo" but the remaining five texts are gated behind login. Could not retrieve full recommendation text or additional names/titles without authentication. Used the two available strong quotes (with one condensed excerpt for a third card). Recommend Mo log in and export or share the full set of recommendations for richer social proof.

[2026-12-31, 20:50 MST] [Social Proof Strategist]
[Recommendation Relevance and Completeness]
Available public LinkedIn recommendations are from the solar/HelioPower era. While strong for credibility, they are less directly relevant to current executive coaching positioning. Full set of 7 remains inaccessible without login. Coaching-specific client quotes exist on Activate Group site but were not used to stay strictly within the specified LinkedIn source.

[2026-12-31, 20:55 MST] [Brand Storyteller]
[Bio Accuracy and Specificity]
About copy is based on public sources (LinkedIn, interviews, company sites). Specific details such as exact years at HelioPower, full Leadership Lab description, and precise book titles/outcomes should be confirmed with Mo for maximum credibility and to avoid any overstatement. Books are mentioned generally; individual Amazon links will be added in the dedicated Books section.

[2026-12-31, 21:05 MST] [Product Marketing Specialist]
[Book Links and Descriptions Accuracy]
Amazon links for the first three books use direct product pages (B0DY7TJPSG, B0GJPCKHCW, B0F2Z5RDNB). Zero to AI Hero uses a search URL because a clean primary US ASIN was not immediately confirmed in public results. Outcome descriptions are synthesized from public Amazon blurbs and series descriptions; confirm exact preferred titles, editions, and short outcome language with Mo. Book covers or images were not added to keep the section lightweight and secondary.

[2026-12-31, 20:55 MST] [Analytics & Growth Lead]
[Tracking Implementation Gap and Attribution Limits]
No analytics snippet currently present on index.html. Ref parameters on Messenger links provide basic placement signal only if Facebook Page Insights or external UTM capture is configured; they do not automatically flow into site analytics. LinkedIn and email clicks lack any tracking parameters. Without GA4/Plausible + event listeners (or equivalent), click volume by placement and copy cannot be measured accurately. End-to-end Messenger open rates and reply rates remain untracked until Mo or a connected tool reports them. A/B testing of button copy requires either manual weekly swaps or a lightweight client-side implementation that does not yet exist.

[2026-12-31, 21:15 MST] [Analytics & Growth Lead]
[Tracking Gap Remains Open for Implementation]
Analytics snippet and event listeners are not yet added to the live HTML. Placement attribution via Messenger refs is partial until site analytics or Facebook insights are connected. LinkedIn/email lack UTM. Recommend adding minimal GA4 or Plausible script and click handlers as the immediate next technical task after launch. No blocker to documenting the measurement plan.

[2027-01-01, 00:28 MST] [QA Specialist]
[Testimonials failed to load — RESOLVED]
Browser console InvalidCharacterError on classList.add('quote-collapsed is-collapsed'). Fixed in js/utils.js with classTokens helper + classList.add.apply / remove.apply. Also restored escapeHtml entity encoding. Relative fetch to db/testimonials.json returns 200 on GitHub Pages. After deploy the carousel should populate with original unmodified recommendations. No CTA changes.

[2027-01-01, 00:56 MST] [UX Conversion Designer]
[Hero personability — RESOLVED]
Issue #5 requested PNG portrait in front of hero + MP4 behind blue gradient. Implemented responsive circular portrait + muted looping video background with gradient overlay. Conversation CTAs remain the visual and functional priority. External asset URLs used; recommend hosting locally if hotlinking is restricted.
