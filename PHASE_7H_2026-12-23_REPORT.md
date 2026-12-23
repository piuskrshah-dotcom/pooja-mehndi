# Phase 7H — Live Production Audit

Date: 2026-12-23

## Purpose
Measure the currently deployed https://poojamehndi.co.in/ independently of local pull-request previews. The Phase 7G local test achieved a three-run mobile Performance median of 100, but that result does not establish the score of the live production site.

## Scope
- Three independent mobile Lighthouse runs against the live HTTPS domain.
- Three independent desktop Lighthouse runs against the same live domain.
- Performance, Accessibility, Best Practices and SEO category scores.
- FCP, LCP, TBT, CLS and Speed Index medians.
- Raw JSON reports retained as a workflow artifact for inspection.

## Safety
This workflow is read-only. It does not deploy, change DNS, edit production files or merge any pull request.

## Interpretation
Production results may differ from the local preview due to CDN/cache behaviour, network conditions, and the version currently deployed. Compare production results with the Phase 7G local baseline before deciding whether to merge any code changes.
