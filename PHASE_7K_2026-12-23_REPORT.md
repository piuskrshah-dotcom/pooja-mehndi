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


## Results — live production diagnostics

Workflow: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51380008956

Artifact: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51380008956/artifacts/17683016188

### Actual response headers

All five tested first-party resources returned HTTP/2 200 and `Cache-Control: max-age=600` (10 minutes):
- Homepage HTML
- `style.css`
- `app.js`
- `assets/optimized/p03-640.avif`
- `assets/optimized/p03-640.webp`

GitHub Pages is the response server (`server: GitHub.com`), with Fastly in the delivery path. ETags and Last-Modified headers are present. This confirms the short cache lifetime shown by PageSpeed Insights is real for these resources. The repository cannot directly set GitHub Pages response cache headers. A CDN/proxy layer or a hosting change would be required to override them; neither is recommended without a separate cost, DNS, cache-invalidation, security, and rollback assessment.

### Measured transfer sizes

| Resource | Transfer bytes |
|---|---:|
| Homepage HTML | 8,525 |
| style.css | 25,357 |
| app.js | 37,854 |
| p03-640.avif | 35,078 |
| p03-640.webp | 73,574 |

The AVIF variant is 52.3% smaller than the WebP fallback for the tested hero image. The responsive image delivery is working. No image format change is warranted from this sample.

### Fresh live production Lighthouse audit

Workflow: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51380001506

Three-run medians:
- Mobile Performance 100; Accessibility 100; Best Practices 100; SEO 100.
- Mobile FCP 955 ms; LCP 1,051 ms; TBT 31 ms; CLS 0.000; Speed Index 1,031 ms.
- Desktop Performance 91; Accessibility 100; Best Practices 100; SEO 100.
- Desktop FCP 928 ms; LCP 1,866 ms; TBT 28 ms; CLS 0.000; Speed Index 935 ms.

Desktop individual Performance scores were 90, 93, and 91. Mobile scores were 100 in all three runs.

### Decision

- Preserve the current image formats and existing website code.
- Do not attempt to change GitHub Pages cache headers through repository-only edits; that is not supported by this setup.
- Mobile is already at a repeatable 100 in this audit. Do not risk mobile regressions to chase desktop.
- Desktop performance is variable (median 91) and its LCP is 1.866 seconds. Any next optimisation should be desktop-specific, evidence-led, and tested independently before deployment.
- No production code or hosting changes were made in Phase 7K.
