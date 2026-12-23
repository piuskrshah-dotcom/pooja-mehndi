# Phase 7C — Mobile Lighthouse Measurement

Date: 2026-12-23

## Purpose
Add repeatable, browser-based mobile Lighthouse measurement to the optimisation review process. Static validation alone cannot establish real page performance.

## Scope
- Run Lighthouse against the homepage served from the pull-request checkout.
- Use Chrome headless with mobile emulation and simulated throttling.
- Record Performance, Accessibility, Best Practices and SEO category scores.
- Print First Contentful Paint, Largest Contentful Paint, Total Blocking Time, Cumulative Layout Shift and Speed Index.
- Upload the full Lighthouse JSON report as a GitHub Actions artifact for 14 days.

## Guardrails
- This workflow measures a pull-request preview; it does not deploy changes to production.
- It does not enforce an arbitrary score threshold. Performance is measured first, then improvements are selected from the actual audit evidence.
- Lighthouse results can vary between runs. Compare repeated runs under the same conditions and prioritise field data/Core Web Vitals where available.
- Original portfolio JPEGs and current site content remain preserved.

## Verification status
The workflow is newly added in this phase. Its first GitHub Actions run must complete before its Lighthouse output can be treated as verified. No new Lighthouse score is claimed in this report.

## Next review
Inspect the generated JSON for LCP element, image delivery, render-blocking resources, caching, unused CSS/JavaScript and accessibility/SEO regressions. Record the measured results before choosing the next optimisation.
