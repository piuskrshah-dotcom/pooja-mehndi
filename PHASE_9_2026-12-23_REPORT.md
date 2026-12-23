# Phase 9 — Search visibility and local discovery audit

Date: 2026-12-23

## Evidence reviewed

User-provided Google Search Console screenshots, 3-month view:
- Total clicks: 8
- Total impressions: 37
- Average CTR: 21.6%
- Indexed pages: 3, not indexed: 0 (Page indexing report last updated 18 Dec 2026)
- Sitemap `/sitemap.xml`: submitted 17 Dec 2026, last read 22 Dec 2026, status Success.
- Pages report: homepage 8 clicks / 36 impressions; `/mehndi-artist-assam/` 1 click / 5 impressions; `/bridal-mehndi-sivasagar/` 0 clicks / 5 impressions.
- Visible query rows: "pooja mehndi artist" 5 impressions; "mehndi artist near me" 3; "pooja mehndi" 2; "mehendi artist near me" 1; "pooja mehandi artist" 1; "pooja mehandi" 1. All shown with 0 clicks.
- Query and page rows are partial/anonymized Search Console tables and do not reconcile to the overview totals; don't treat them as exhaustive.

User-provided Google Search screenshots:
- Branded query "Pooja Mehndi Artistry" displays the owner Business Profile and the official website result.
- Query "mehndi artist Sivasagar" displays a local business pack; Pooja Mehndi Artistry appears second in the captured result with 5.0 stars and 40 reviews. This is a single personalized/location-specific observation, not a stable rank guarantee.
- The screenshot's AI Overview text describes Pooja as offering doorstep service across Sivasagar and seven years of experience. The experience claim is not independently verified here and must not be copied to the website without owner confirmation.

Google Business Profile screenshot:
- Business location: "No location; deliveries and home services only" — correct privacy-preserving service-area setup.
- Service area includes Assam, India plus towns/districts including Jorhat, Nazira, Sonapur, Golaghat, Guwahati, Tinsukia, Charaideo, Dibrugarh, Sivasagar, Demow, Sonari and Sarupathar.
- User confirmed Pooja accepts bookings anywhere in Assam, subject to availability and advance travel arrangements. Keep Assam statewide service area. No public residential address.
- Phone number edit was marked pending review. Do not resubmit or alter while pending.

## Repository source review (main)

Reviewed:
- `index.html`
- `bridal-mehndi-sivasagar/index.html`
- `mehndi-artist-assam/index.html`
- `sitemap.xml`

Findings:
- Homepage title: "Pooja Mehndi Artistry | Mehndi artist in Sivasagar, Assam".
- Homepage meta description already correctly describes home visits across Assam, subject to availability.
- Homepage H1 is "Mehndi Artist in Sivasagar, Assam".
- Bridal landing page title, description, canonical, H1, bridal portfolio and WhatsApp enquiry CTA are present.
- Assam landing page title, description, canonical, H1, service list, state-wide travel wording and WhatsApp enquiry CTA are present.
- Both landing pages and homepage have relevant canonical URLs and descriptive metadata.
- Sitemap contains exactly the homepage and the two landing pages, matching the three indexed pages in the screenshot.
- Website copy accurately says home visits are the usual arrangement, statewide Assam travel is subject to availability and advance arrangements, and studio appointments are rare/by prior arrangement.
- Do not publish a residential address or claim a public walk-in studio.

## Recommendations

1. Preserve the existing three-page architecture and avoid creating thin town-specific pages.
2. Keep the state-wide Assam service-area setting because the owner confirmed service across Assam.
3. Wait for the pending phone edit review; do not resubmit.
4. Do not rewrite metadata based solely on the Google snippet: Google can generate snippets from visible page content and may not use the exact meta description. The current homepage description is already accurate.
5. Monitor Search Console over a longer interval. With 37 impressions, 8 clicks and a small query sample, avoid drawing strong CTR/ranking conclusions.
6. Improve the bridal page through genuine portfolio additions and relevant internal links only when original work/content is available. Do not invent experience, testimonials, service availability, pricing or locations.
7. Track Search Console query/page performance and Google Business Profile interactions monthly.

## Release decision

No production code change is recommended from this evidence. Current technical SEO structure is sound for the observed scale. This branch contains documentation only. Any future metadata/content edits should be based on more query data or a specific factual correction, followed by validation and user approval before deployment.

## Lighthouse validation (PR #15 workflow)

The workflow ran three independent audits against the live production URL on 23 Dec 2026, separate from the PR-preview mobile audits.

### Live production — mobile (three-run median)
- Performance: 99 (runs: 92, 99, 99)
- Accessibility: 100 (100, 100, 100)
- Best Practices: 100 (100, 100, 100)
- SEO: 100 (100, 100, 100)
- FCP: 912 ms; LCP: 1,542 ms; TBT: 109 ms; CLS: 0.000; Speed Index: 946 ms.

### Live production — desktop (three-run median)
- Performance: 80 (runs: 80, 79, 92)
- Accessibility: 100 (100, 100, 100)
- Best Practices: 100 (100, 100, 100)
- SEO: 100 (100, 100, 100)
- FCP: 915 ms; LCP: 3,290 ms; TBT: 83 ms; CLS: 0.000; Speed Index: 1,093 ms.

### PR preview — mobile (three-run median)
- Performance: 100; Accessibility: 100; Best Practices: 100; SEO: 100.
- FCP: 1,127 ms; LCP: 1,127 ms; TBT: 38 ms; CLS: 0.000; Speed Index: 1,127 ms.
- This preview audit is not a substitute for the live-production result above.

The desktop production performance median is materially lower and variable. Do not claim a universal Lighthouse 100. Preserve the live results as the baseline for a targeted desktop investigation; do not change production code on the basis of a single run or a preview score.

Workflow runs:
- [Live production Lighthouse](https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51394545969)
- [PR preview mobile Lighthouse](https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51394546046)
- [Static validation](https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51394546032)
