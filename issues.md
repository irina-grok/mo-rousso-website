# Issues Log

Issues identified during development of the morousso.com marketing funnel.

---

[2026-12-31, 20:30 MST] [Conversion Copywriter]
[Messenger Link Verification]
Used Facebook Page ID 61575868675549 for the m.me link based on public profile data. Needs confirmation that the Page is set up for Messenger and that the link opens a chat correctly on both mobile and desktop. If the Page has a custom username, prefer that over the numeric ID for cleaner URLs.

[2026-12-31, 20:35 MST] [Conversion Copywriter]
Hero CTA Link Testing Needed
Primary Messenger deep link should be tested end-to-end by a real user (mobile + desktop) to confirm it opens a conversation with Mo. LinkedIn secondary link is profile-only; if Mo enables "Message" button visibility, a direct /messaging link could reduce one click. No other blockers for the hero itself.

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

[2026-12-31, 21:10 MST] [UX Conversion Designer]
[CTA Channel Testing and Email Confirmation]
Sticky Messenger button and all m.me links still require real-user testing on mobile and desktop to confirm chat opens correctly with Mo. LinkedIn remains a profile link (not a direct compose); a member-specific messaging URL would reduce friction if available. Email uses public mo.rousso@gmail.com from the original site and Facebook page—confirm this is the preferred address and that Mo monitors it. Pre-filled mailto body may be adjusted based on preferred intake language.

[2026-12-31, 20:52 MST] [CRO Friction Specialist]
[Header Mobile Stacking and Link Testing]
Fixed header stacks vertically on mobile (<640px) to fit links; may slightly increase initial load height. All new nav and footer links use same Messenger deep link and confirmed email. Still requires end-to-end real-user testing of m.me and LinkedIn on mobile/desktop. LinkedIn remains profile (no direct compose available without member ID). Confirm preferred email address is monitored.

[2026-12-31, 20:55 MST] [Analytics & Growth Lead]
[Tracking Implementation Gap and Attribution Limits]
No analytics snippet currently present on index.html. Ref parameters on Messenger links provide basic placement signal only if Facebook Page Insights or external UTM capture is configured; they do not automatically flow into site analytics. LinkedIn and email clicks lack any tracking parameters. Without GA4/Plausible + event listeners (or equivalent), click volume by placement and copy cannot be measured accurately. End-to-end Messenger open rates and reply rates remain untracked until Mo or a connected tool reports them. A/B testing of button copy requires either manual weekly swaps or a lightweight client-side implementation that does not yet exist.

[2026-12-31, 21:15 MST] [Analytics & Growth Lead]
[Tracking Gap Remains Open for Implementation]
Analytics snippet and event listeners are not yet added to the live HTML. Placement attribution via Messenger refs is partial until site analytics or Facebook insights are connected. LinkedIn/email lack UTM. Recommend adding minimal GA4 or Plausible script and click handlers as the immediate next technical task after launch. No blocker to documenting the measurement plan.

[2026-12-31, 21:25 MST] [Senior Front-End Developer]
[Resolved: Book Links and Descriptions Accuracy]
Updated Zero to AI Hero link from search URL to confirmed direct ASIN https://www.amazon.com/dp/B0FHY769ZH in index.html. Remaining confirmation of preferred titles and outcome language still requires input from Mo. Files changed: index.html.

[2026-12-31, 21:30 MST] [Senior Front-End Developer]
[Resolved: Tracking Implementation Gap and Attribution Limits]
Added data-channel/data-placement click listeners that fire standardized cta_click events (channel, placement, copy_variant) into dataLayer when present. Full analytics snippet (GA4/Plausible) still requires Mo's measurement ID to be inserted in <head>. Files changed: index.html.

[2026-12-31, 22:45 MST] [Senior JavaScript Developer]
[Resolved: Testimonials did not load]
Moved testimonials.json to db/testimonials.json and updated DATA_URL in js/testimonials.js to 'db/testimonials.json'. Updated architecture.md and README.md with the new file structure. Original recommendation text left unmodified. Root file deleted. Carousel should now load correctly when served over HTTP. Files changed: db/testimonials.json, js/testimonials.js, architecture.md, README.md; deleted testimonials.json.

[2027-01-01, 00:00 MST] [Senior JavaScript Developer]
[Resolved: There are no pictures of books. (issue #3)]
Implemented dynamic books section: db/books.json holds titles, descriptions, Amazon URLs, and coverImage fields (Amazon high-res for Let AI Do It; high-fidelity Amazon-sourced covers for How to Build...; empty for the remaining two pending stable Amazon landing image extraction). js/books.js fetches and populates #books-grid with cards including <img class="book-cover"> when present. index.html mount point emptied and script added (load order preserved). main.js inits MoBooks. CSS added for covers. High-fidelity 3D mockups not generated as binary assets; current covers are high-res product images suitable for the secondary books section. Files changed: db/books.json, js/books.js, js/main.js, index.html, style.css, architecture.md, README.md, progress.md, issues.md.

[2027-01-01, 00:05 MST] [Senior Front-End Developer]
[Resolved: There are no pictures of books. (issue #3) — partial]
Books section is live with dynamic cards from db/books.json. Stable high-res covers present for Let AI Do It (Amazon) and How to Build an AI-Powered Business (SA Examiner). Freedom Machine and Zero to AI Hero have empty coverImage pending reliable public Amazon image URLs (Amazon blocks automated extraction). Messenger SVG icons added to all primary CTAs for clearer conversion path. Files changed: index.html, style.css, db/books.json.
