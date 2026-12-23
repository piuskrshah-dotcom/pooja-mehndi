# Phase 7A — Critical Rendering Path Optimisation
**Date:** 2026-12-23  
**Repository:** piuskrshah-dotcom/pooja-mehndi  
**Branch:** phase-7-critical-path-optimisation  
**Base:** main at `c8421cb7e6f0172d25c21d958b44aa1c3aed281e`

## Objective
Improve the homepage's mobile loading path while preserving the approved design, original portfolio photographs, five existing font families, SEO metadata and the WhatsApp booking flow. Target a higher Lighthouse mobile Performance score; a score of 100 is a stretch target and cannot be guaranteed across changing test conditions.

## Lighthouse baseline supplied by the owner
- Mobile Performance: 86
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- First Contentful Paint: 1.5 s
- Largest Contentful Paint: 4.1 s
- Total Blocking Time: 0 ms
- Cumulative Layout Shift: 0
- Speed Index: 2.8 s
- Opportunities: image delivery (estimated 996 KiB), cache lifetimes (1,060 KiB), render-blocking requests (740 ms).

The LCP breakdown screenshot identifies `p03.jpg` (Palace & peacock) as the image element. Its displayed subparts sum to approximately 530 ms, which does not reconcile with the 4.1 s headline LCP metric; rerun Lighthouse after this change and inspect the exact element/trace if the discrepancy remains.

## Source changes
1. `index.html`
   - Retain all five existing Google Font families and the current `display=swap` request.
   - Preload the Google Fonts CSS and apply it asynchronously using a print-media onload switch, with a `noscript` stylesheet fallback. This removes the font CSS from the critical render-blocking path without removing the branded fonts.
   - Preload only `p03.jpg`, the identified homepage LCP image, rather than preloading all three hero images at high priority.
   - Add `defer` to the existing application script.
2. `app.js`
   - Keep all three hero images eager so the existing hero composition remains visible.
   - Set `fetchpriority="high"` only on the identified LCP hero image (portfolio ID 2 / `p03.jpg`). The other two hero images retain normal priority.
   - Retain high priority for the user-opened photo viewer.
3. `scripts/validate_site.py`
   - Add regression checks for the one-image preload, asynchronous Google Fonts stylesheet and fallback, and deferred application script.
   - Add a dependency-free JPEG SOF parser that checks every one of the 17 declared `IMG_DIMENSIONS` entries against the actual JPEG file. The validation now protects the image dimensions from future accidental drift.

## Image inventory
The 17 original JPEGs were read from the repository in base64 form and their JPEG SOF dimensions were parsed. All 17 declared dimensions in `app.js` match the corresponding original files.
The six images highlighted by Lighthouse (`p01.jpg`–`p06.jpg`) total approximately 1,151 KiB in the repository. No original photo has been modified, recompressed or replaced in this phase.

## Preservation
- No visual redesign or content rewrite.
- No change to SEO titles, descriptions, canonicals, structured data, sitemap or robots.txt.
- No change to business details, original photography, booking questions, WhatsApp number or handoff content.
- No production deployment or merge is included in this phase.

## Remaining work / limits
- The estimated 996 KiB image-delivery saving still needs a separately validated responsive WebP/AVIF asset-generation pass. This phase does not claim to deliver that saving.
- GitHub Pages does not expose an ordinary repository `_headers` file for arbitrary long browser cache lifetimes. Do not change DNS, CDN or hosting configuration without measuring and separately approving that change.
- Run the existing GitHub Actions validator, then rerun PageSpeed Insights on mobile with the same URL/device profile. Compare FCP, LCP, TBT, CLS, Speed Index and category scores. Lighthouse scores are estimates and vary between runs.

## Verification status
- Source changes re-fetched from the optimisation branch.
- JPEG dimensions parsed from repository image bytes and matched against the source array.
- GitHub Actions validation is pending the pull-request run.
- No live browser, network waterfall or post-change Lighthouse run has been performed in this phase.

## Status
Isolated on `phase-7-critical-path-optimisation`; not merged or deployed. Await owner review after automated validation.
