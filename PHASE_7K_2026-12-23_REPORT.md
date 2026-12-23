# Phase 7K — Live resource diagnostics

Date: 2026-12-23

## Objective
Inspect the deployed website's actual HTTP cache headers and transfer sizes before proposing resource-delivery changes.

## Scope
A read-only GitHub Actions workflow requests the live homepage, CSS, JavaScript, and the responsive hero image variants. It records response headers and downloaded transfer sizes. No production resources are modified.

## Why this phase is diagnostic only
The user's PageSpeed screenshot previously estimated potential cache-lifetime savings. GitHub Pages controls the response headers for hosted static assets, so the actual `Cache-Control`, `Age`, `ETag`, and `Last-Modified` headers must be checked before assuming cache policy can be changed in the repository. Similarly, image transfer sizes should be measured from the live origin rather than inferred from source files.

## Files examined
- `index.html`: responsive AVIF hero preload, asynchronous Google Fonts, deferred app.js.
- `app.js`: responsive AVIF/WebP image source generation and gallery interaction.
- `style.css`: full site stylesheet and visual transitions.
- `scripts/validate_site.py`: existing static integrity checks.

## Diagnostic workflow
`.github/workflows/phase-7k-live-diagnostics.yml` records headers and transfer bytes for:
- Homepage HTML
- `style.css`
- `app.js`
- `assets/optimized/p03-640.avif`
- `assets/optimized/p03-640.webp`

## Acceptance criteria
- Capture live response headers for each resource.
- Capture actual transfer byte counts.
- Do not change cache headers or migrate hosting based on assumptions.
- Do not change hero, CSS, JavaScript, image quality, or visual design in this phase.

## Deployment
Diagnostics only. No production code changes are proposed or deployed.
