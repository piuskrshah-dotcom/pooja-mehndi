# Phase 7B — Responsive Portfolio Image Delivery
**Date:** 2026-12-23  
**Branch:** phase-7b-responsive-images  
**Base:** phase-7-critical-path-optimisation (PR #4)

## Objective
Reduce portfolio image transfer sizes on mobile using responsive AVIF and WebP alternatives while preserving the original JPEGs as fallbacks and retaining the existing image descriptions and intrinsic layout dimensions.

## Implementation
- Added `scripts/optimize_images.mjs`, which uses Sharp to generate width variants at 320, 480, 640 and the original image width (without upscaling).
- Generates AVIF (quality 45) and WebP (quality 78) alternatives for all 17 original portfolio images.
- Outputs assets under `assets/optimized/`; original JPEGs are not overwritten.
- Updated the shared portfolio image renderer to use a `picture` element with AVIF and WebP `srcset` sources and the original JPEG as the fallback.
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
