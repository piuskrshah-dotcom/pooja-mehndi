# Phase 4 — Targeted Mobile Performance and Accessibility Improvements
**Date:** 2026-12-23  
**Repository:** piuskrshah-dotcom/pooja-mehndi  
**Working branch:** perf-accessibility-phase-4  
**Base:** main at `144ff9c5c9ac0b5bbe2c1e2f6dbcde9e36a3b9b3`

## User-approved scope
Improve the existing website in place. Preserve its design, content, portfolio, SEO URLs and metadata, domain configuration, WhatsApp booking/enquiry workflow and all existing page behaviour. No redesign or booking changes.

## Source changes
1. `index.html`
   - Added preload hints for the three above-the-fold portfolio images used by the homepage hero.
   - Initially removed two font families (Rozha One and Great Vibes), but a subsequent full CSS review found both are actively used by existing heading and logo selectors. Restored both imports in a follow-up commit; the final branch retains Fraunces, DM Sans, Rozha One, Amita and Great Vibes. No existing typography dependency is intentionally removed.
2. `app.js`
   - Added verified intrinsic dimensions to all 17 portfolio image elements using dimensions parsed from the original JPEG files. Retained the existing image wrapper/cropping behaviour and lazy/eager loading strategy.
   - Corrected the services selector semantics: it is a pressed-state filter group, not an ARIA tab interface. Changed its container to `role="group"`, removed tab roles/selected state, and retained `aria-pressed` updates.
3. `style.css`
   - Reserved a 4:5 image box for portfolio images to reduce layout movement while images load.
4. `bridal-mehndi-sivasagar/index.html` and `mehndi-artist-assam/index.html`
   - Added verified source dimensions to the four portfolio images on each page; adjusted the gallery images to retain their original proportions rather than forcing a crop.

## Verification performed
- Re-fetched all five modified source files from the working branch after commits.
- Confirmed all three hero preload references exist.
- Re-inspected the complete `style.css` after review and found active uses of Rozha One and Great Vibes; restored both Google Fonts imports. Confirmed the final font request includes all five families referenced by the existing site styles.
- Confirmed the service selector uses a group and the active button's `aria-pressed` state is updated.
- Confirmed source-accurate image dimension attributes exist on the homepage portfolio renderer and both SEO landing pages. Confirmed gallery images retain their source proportions.
- No live browser test, JavaScript runtime test, production deployment test, PageSpeed rerun, network waterfall, image re-encoding, or booking-flow regression test has been performed in this phase.

## Important technical limits / remaining work
- GitHub Pages does not provide a repository-level `_headers` file mechanism for setting arbitrary Cache-Control headers. Do not add a Cloudflare/CDN dependency or change hosting just to address Lighthouse's cache-lifetime suggestion. Revisit only if a measured response-header inspection proves it is necessary and the owner approves a hosting change.
- The portfolio files remain JPEGs. This phase did not replace original portfolio assets or create WebP/AVIF variants because binary source assets were not downloaded and visually checked. Image conversion must preserve the actual portfolio photographs and compare quality before rollout.
- Lighthouse's estimated savings (cache lifetimes, image delivery, render-blocking requests) are diagnostic opportunities, not guaranteed savings.
- The homepage portfolio images have verified source dimensions (p01–p06: 760 × 1612 except p06 760 × 1688; p07–p09: 720 × 720; p10–p17: 720 × 959/960/961). Homepage cards intentionally crop within their existing 4:5 display wrapper; the two SEO galleries preserve original image proportions.
- Performance score and LCP are lab measurements and can vary between runs. Retest all three URLs on mobile and desktop after deployment.

## Files changed
- `index.html`
- `app.js`
- `style.css`
- `bridal-mehndi-sivasagar/index.html`
- `mehndi-artist-assam/index.html`

## Status
Changes are isolated on `perf-accessibility-phase-4`. They are not deployed to the live `main` branch. Review the pull request and merge only after the owner is satisfied with the proposed changes.
