# Phase 7J — Static hero first paint and LCP experiment

Date: 2026-12-23

## Objective
Reduce first-visit mobile Largest Contentful Paint render delay by making the existing homepage hero available in the initial HTML response, before the deferred application script runs.

## Changes
- Replaced the initial SEO-only intro fallback in `index.html` with the existing homepage hero content and its three original portfolio images.
- Used the same responsive AVIF/WebP sources and JPEG fallbacks already used by the application.
- Kept the LCP candidate image (p03) eager and high priority; other hero images remain eager.
- Added a no-JavaScript fallback description and WhatsApp/Instagram links.
- Updated the first route in `app.js` to retain the HTML-rendered hero node instead of replacing it with the JavaScript-generated duplicate. Subsequent hash navigation remains unchanged.
- No CSS, booking flow, navigation, portfolio source photos, SEO metadata, domain, or hosting configuration changed.

## Validation required
- Existing static-site validation and JavaScript syntax checks.
- Lighthouse three-run mobile and desktop tests against the PR preview/local static server.
- Confirm LCP element, LCP, CLS, accessibility, SEO, and category scores.
- Manually inspect mobile and desktop hero appearance, featured image click behaviour, gallery, and booking handoff.

## Rollback
Revert this PR if the static hero introduces visual differences, duplicate content, broken image interactions, or no repeatable LCP improvement.

## Deployment
This is an experiment branch only. It must not be merged or deployed until the results are reviewed and the user explicitly approves.
