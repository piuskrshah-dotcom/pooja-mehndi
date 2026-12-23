# Phase 8 — Production readiness and booking quality assurance

Date: 2026-12-23

## Purpose
Run read-only checks against the deployed public website before making further production changes.

## Scope
- Verify homepage, two SEO landing pages, robots.txt, sitemap.xml, CSS, JavaScript, original portfolio image samples and responsive AVIF variants return successfully.
- Parse homepage local href/src references and issue HEAD requests to check that same-origin resources are reachable.
- No forms are submitted, no WhatsApp messages are sent, and no production files are modified.

## Manual checks still required
Automated HTTP checks cannot verify visual appearance or a real WhatsApp booking handoff. Manually check:
1. Homepage on Android mobile and desktop.
2. Gallery filters and image viewer.
3. Service selection and booking form validation.
4. WhatsApp handoff using a test enquiry without sending an actual message.
5. Contact links, Instagram link, and both SEO landing pages.
6. No public residential address or unsupported studio walk-in claims.

## Performance policy
Keep the current production performance implementation frozen. PageSpeed Insights screenshots supplied by the user show 100 on both mobile and desktop. Phase 7K automated production Lighthouse also measured mobile median 100. Do not make speculative performance changes.

## Deployment
This phase is QA only. It does not deploy or modify production code.
