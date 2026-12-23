# Phase 7B — Responsive Portfolio Image Delivery
**Date:** 2026-12-23  
**Branch:** phase-7b-responsive-images  
**Base:** phase-7-critical-path-optimisation (PR #4)

## Objective
Reduce portfolio image transfer sizes on mobile using responsive AVIF and WebP alternatives while preserving the original JPEGs as fallbacks and retaining the existing image descriptions and intrinsic layout dimensions.

## Implementation
- Added `scripts/optimize_images.mjs`, which uses Sharp to generate width variants at 320, 480, 640 and the original image width (without upscaling).
- Generates AVIF (quality 45) and WebP (quality 78) alternatives for all 17 original portfolio images.
- Outputs 136 files under `assets/optimized/`; original JPEGs are not overwritten.
- Total generated asset bytes across all variants: 6,999,228 bytes. This is the repository footprint of all variants, not the amount a visitor downloads in one page view.
- Original 17 JPEGs total 2,332,372 bytes.
- Aggregate AVIF size for the 480px variants: 412,631 bytes (about 82% below the combined original JPEG bytes). At 640px: 642,647 bytes (about 72% below). These are file-size comparisons, not Lighthouse results.
- Aggregate WebP size for the 480px variants: 985,950 bytes (about 58% below the combined original JPEG bytes).
- Updated the shared portfolio image renderer to use a `picture` element with AVIF and WebP `srcset` sources and the original JPEG as the fallback.
- Updated the homepage LCP preload to use responsive AVIF source candidates, avoiding an unnecessary JPEG preload for browsers supporting AVIF.
- Updated the static validator to check the AVIF LCP preload.
- Retains original alt text, width and height, eager/lazy loading behaviour, and fetch priority.
- Added a GitHub Actions workflow to install Sharp, generate the variants, run static validation and JavaScript syntax validation, and commit the generated variants to this branch.

## Preservation
- Original JPEG files are untouched.
- No design, portfolio captions, alt text, SEO metadata, canonical URLs, booking questions or WhatsApp handoff changes.
- No production changes; this work is proposed on a branch stacked on Phase 7A.

## Validation
- Image conversion and size comparison are performed by GitHub Actions.
- The workflow validates the site and JavaScript after generating the variants.
- A post-deployment Lighthouse run is still required to measure actual LCP and performance score. Estimated Lighthouse savings are not treated as guaranteed results.
- Browser visual comparison remains required to confirm image rendering and crop parity.

## Risks and notes
- AVIF and WebP are served only when the browser supports the format; JPEG remains the fallback.
- Responsive source widths are generated from each original image's actual width; no upscaling.
- Generated assets increase repository size. Their actual size must be reviewed in workflow output before merge.

## Status
Proposed in PR #5, based on PR #4. Not merged or deployed.


## Additional regression fix — hero image rotation
- Review found that the homepage hero rotation changed only the nested JPEG `img.src`, leaving the enclosing AVIF/WebP `source` candidates pointed at the previous photograph.
- Updated hero rotation to replace the complete `picture` markup through the shared responsive renderer, so AVIF, WebP and JPEG fallback all change together.
- The rotating hero image no longer inherits high fetch priority; only the initial identified LCP image does. This avoids repeatedly elevating subsequent decorative hero swaps above other resources.
- Added an immediate-completion path for cached image loads so the transition does not remain faded when the browser has already completed the new image.
- This is a source-level regression fix; browser-level animation and visual verification remains required after deployment.


## CI workflow refinement
- The image-generation workflow previously listened to both branch pushes and pull-request events. A generated-asset commit from a pull-request run also triggered a push run, causing redundant overlapping image-generation jobs and cancellations.
- Restricted this workflow to pull-request opened/synchronize/reopened events. The PR run still generates and commits missing variants, and the resulting synchronize event validates the committed assets. This avoids the unnecessary push-triggered duplicate.
- This workflow change does not alter the production site or asset output.


## Responsive markup and validation hardening
- Explicitly set the new `picture` wrapper to fill the existing `.im` frame, preserving the current crop container and aspect-ratio layout.
- Extended the static HTML validator to inspect every candidate URL in `srcset` and `imagesrcset`, including generated AVIF/WebP files and the responsive LCP preload. Previously, the validator checked `src` and `href` but did not inspect responsive candidate URLs.
- Added a regression assertion for the `.im picture` frame sizing rule.
- This closes a validation gap: broken responsive image candidate paths can now fail CI instead of escaping static checks.
