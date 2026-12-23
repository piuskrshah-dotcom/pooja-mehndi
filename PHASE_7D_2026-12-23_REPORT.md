# Phase 7D — Responsive Image Sizing and LCP Findings

Date: 2026-12-23

## Evidence from Phase 7C
The first mobile Lighthouse audit on the Phase 7C pull-request checkout completed successfully:
- Performance: 90
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 1.0 s
- LCP: 3.5 s
- TBT: 100 ms
- CLS: 0.016
- Speed Index: 1.2 s

These are one simulated Lighthouse run, not field data or a guaranteed repeatable score.

## Important LCP finding
Lighthouse's LCP breakdown identified the hero lead paragraph (main#app > section.hero > div > p.lead) as the LCP element in this run, not the p03 hero photograph. The breakdown reported approximately 471 ms element render delay. Therefore, further image-preload changes alone should not be assumed to solve the LCP result. Font loading and hero text rendering need separate inspection.

## Responsive image delivery finding
Lighthouse's image-delivery insight estimated approximately 204 KiB of potential savings. It flagged multiple AVIF portfolio images delivered at 640px even where the rendered cards were substantially smaller. The shared pic() renderer and preload used (max-width: 760px) 80vw, 600px, which overstated the image slot size for the site's hero and portfolio cards.

## Changes in this phase
- Updated the shared responsive image sizes value to (max-width: 600px) 45vw, 320px.
- Updated the homepage AVIF preload imagesizes to the same value, preserving preload/source selection consistency.
- Updated both SEO landing pages' responsive picture sizes to match the measured card layout.
- Preserved all original JPEG fallbacks, AVIF/WebP variants, alt text, intrinsic dimensions, loading behaviour and existing content.

## Verification
Static validation and the new Lighthouse workflow must pass on this phase's final commit. A new Lighthouse run is required to confirm whether image selection and estimated savings improve. No new performance score is claimed in this report.

## Next actions
1. Compare the new image-delivery insight and selected AVIF widths against Phase 7C.
2. Inspect hero font loading and render delay because the lead paragraph was the LCP element.
3. Evaluate cache headers separately; the local preview server does not reproduce GitHub Pages/CDN caching headers, so its cache insight is not a reliable production cache assessment.
4. Keep the change unmerged until browser and functional checks are complete.
