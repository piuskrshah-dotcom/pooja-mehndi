# Phase 7E — Repeatable Lighthouse Measurement

Date: 2026-12-23

## Why this phase exists
Phase 7C produced Performance 90 and CLS 0.016. Phase 7D produced Performance 87 and CLS 0.121, while LCP changed only from 3.5 s to 3.4 s and estimated image-delivery savings fell from 204 KiB to 71 KiB. A single simulated Lighthouse run can vary, so these values are not sufficient to attribute the score difference to the image sizing change.

## Change
The Lighthouse workflow now performs three independent mobile audits and reports each result plus the median Performance, Accessibility, Best Practices, SEO, FCP, LCP, TBT, CLS and Speed Index. All three JSON reports are uploaded as one artifact.

## Guardrails
- Measurement only; no production deployment.
- No merge or score gate.
- Keep the same mobile emulation and simulated throttling settings across runs.
- Treat three-run medians as more stable than a single run, but not as field Core Web Vitals.
- Investigate CLS only after comparing repeated results and checking the reported layout-shift elements.

## Next analysis
Use the repeated results to determine whether CLS is consistently elevated. Inspect the relevant layout-shift elements and font/layout timing before changing page structure. Continue to target the hero lead paragraph as the LCP element, while separately confirming image candidate sizes.
