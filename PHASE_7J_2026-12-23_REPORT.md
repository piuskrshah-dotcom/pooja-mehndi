# Phase 7J — Static hero first paint and LCP experiment

Date: 2026-12-23

## Objective
Reduce first-visit mobile Largest Contentful Paint render delay by making the existing homepage hero available in the initial HTML response, before the deferred application script runs.

## Changes
- Replaced the initial SEO-only intro fallback in `index.html` with the existing homepage hero content and its three original portfolio images.
- Used responsive AVIF/WebP sources and JPEG fallbacks already used by the application.
- Kept the LCP candidate image (p03) eager and high priority; other hero images remain eager.
- Added a no-JavaScript fallback description and WhatsApp/Instagram links.
- Updated the first route in `app.js` to retain the HTML-rendered hero node instead of replacing it with a JavaScript-generated duplicate. Subsequent hash navigation remains unchanged.
- Added a repeatable three-run desktop Lighthouse workflow.
- No CSS, booking-flow logic, original portfolio photos, metadata, domain, or hosting configuration changed.

## Automated verification
All Phase 7J workflow runs completed successfully:
- Static website validation and JavaScript syntax checks: passed.
- Responsive image generation and validation: passed.
- Three-run mobile Lighthouse audit: passed.
- Three-run desktop Lighthouse audit: passed.
- Live production baseline audit: passed.

### PR branch Lighthouse results (local static preview)
Mobile, three-run median:
- Performance 100 (individual: 98, 100, 100)
- Accessibility 100; Best Practices 100; SEO 100
- FCP 1,153 ms; LCP 1,153 ms; TBT 58 ms; CLS 0.000; Speed Index 1,153 ms

Desktop, three-run median:
- Performance 91 (individual: 91, 88, 92)
- Accessibility 100; Best Practices 100; SEO 100
- FCP 1,315 ms; LCP 1,343 ms; TBT 58 ms; CLS 0.000; Speed Index 1,315 ms

### Live production baseline (before this PR is merged)
Mobile, three-run median:
- Performance 99; Accessibility 100; Best Practices 100; SEO 100
- FCP 1,037 ms; LCP 1,958 ms; TBT 16 ms; CLS 0.000; Speed Index 1,250 ms

Desktop, three-run median:
- Performance 93; Accessibility 100; Best Practices 100; SEO 100
- FCP 975 ms; LCP 1,622 ms; TBT 16 ms; CLS 0.000; Speed Index 975 ms

## Interpretation and limitations
- The PR preview mobile test is consistently fast and its median LCP is 1.153 seconds. This is encouraging, but PR preview and live production are separate test environments; the figures are not a controlled before/after production comparison.
- Desktop preview median Performance is 91 versus a live production baseline of 93. Desktop LCP is 1.343 seconds versus 1.622 seconds, but score and metric variation across environments means no definitive desktop score improvement is claimed.
- The user's independent PageSpeed Insights screenshot also showed a desktop Performance score of 100. Lighthouse scores vary between runs and test environments.
- Automated static and Lighthouse tests do not replace manual visual, interaction, and booking checks on real devices.

## Deployment and rollback
This PR is an approved deployment candidate after automated checks, but post-deployment smoke checks are still required. After merge, verify the live homepage, hero image viewer, gallery filters, route navigation, booking form and WhatsApp handoff on mobile and desktop. If the hero appears duplicated, visual layout changes, or interaction regressions occur, revert the merge commit.
