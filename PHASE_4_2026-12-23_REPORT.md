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
   - Removed two font families not used by the inspected CSS/application source (Rozha One and Great Vibes) from the Google Fonts request. Retained Fraunces, DM Sans and Amita.
2. `app.js`
   - Added explicit intrinsic dimensions to portfolio image elements (800 × 1000) while retaining the existing image wrapper/cropping behaviour and lazy/eager loading strategy.
   - Corrected the services selector semantics: it is a pressed-state filter group, not an ARIA tab interface. Changed its container to `role="group"`, removed tab roles/selected state, and retained `aria-pressed` updates.
3. `style.css`
   - Reserved a 4:5 image box for portfolio images to reduce layout movement while images load.
4. `bridal-mehndi-sivasagar/index.html` and `mehndi-artist-assam/index.html`
   - Added explicit dimensions to the four portfolio images on each page and reserved their display aspect ratio.

## Verification performed
- Re-fetched all five modified source files from the working branch after commits.
- Confirmed all three hero preload references exist.
- Confirmed unused font families were removed from the Google Fonts request.
- Confirmed the service selector uses a group and the active button's `aria-pressed` state is updated.
- Confirmed image dimension attributes and gallery aspect-ratio rules exist on both SEO landing pages.
- No live browser test, JavaScript runtime test, production deployment test, PageSpeed rerun, network waterfall, image re-encoding, or booking-flow regression test has been performed in this phase.

## Important technical limits / remaining work
- GitHub Pages does not provide a repository-level `_headers` file mechanism for setting arbitrary Cache-Control headers. Do not add a Cloudflare/CDN dependency or change hosting just to address Lighthouse's cache-lifetime suggestion. Revisit only if a measured response-header inspection proves it is necessary and the owner approves a hosting change.
- The portfolio files remain JPEGs. This phase did not replace original portfolio assets or create WebP/AVIF variants because binary source assets were not downloaded and visually checked. Image conversion must preserve the actual portfolio photographs and compare quality before rollout.
- Lighthouse's estimated savings (cache lifetimes, image delivery, render-blocking requests) are diagnostic opportunities, not guaranteed savings.
- The 800 × 1000 attributes describe the intended 4:5 display box; the image wrapper uses object-fit cropping. If original source dimensions/aspect ratios are later inspected, update intrinsic dimensions to match actual files while preserving the layout box.
- Performance score and LCP are lab measurements and can vary between runs. Retest all three URLs on mobile and desktop after deployment.

## Files changed
- `index.html`
- `app.js`
- `style.css`
- `bridal-mehndi-sivasagar/index.html`
- `mehndi-artist-assam/index.html`

## Status
Changes are isolated on `perf-accessibility-phase-4`. They are not deployed to the live `main` branch. Review the pull request and merge only after the owner is satisfied with the proposed changes.
