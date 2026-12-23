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

## Results — live production

All six audits completed successfully. Medians are calculated from three independent runs per device.

| Metric | Mobile median | Desktop median |
|---|---:|---:|
| Performance | 99 | 68 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 1,674 ms | 1,679 ms |
| LCP | 1,674 ms | 4,013 ms |
| TBT | 23 ms | 24 ms |
| CLS | 0.000 | 0.006 |
| Speed Index | 2,226 ms | 2,565 ms |

### Run-to-run variation
- Mobile Performance scores: 84, 99, 99. Mobile LCP: 4,303, 1,674, 1,588 ms.
- Desktop Performance scores: 67, 81, 68. Desktop LCP: 5,534, 1,679, 4,013 ms.
- The large LCP spread means a single run is not representative. The mobile median is strong, while desktop is materially slower and less stable.

## Interpretation and next investigation
- The live mobile site is close to the target, with a Performance median of 99 and zero measured layout shift.
- Desktop is the main performance gap: median Performance 68 and LCP 4.0 seconds.
- TBT is low on both devices, so the current evidence does not point to heavy main-thread JavaScript as the primary bottleneck.
- Do not make speculative CSS/JS changes or remove visual features to chase a score. Inspect the six raw JSON reports for desktop LCP element, request timing, image delivery, render-blocking resources and cache behaviour, then make only evidence-based changes.
- Lighthouse's simulated lab results vary between runs and are not a substitute for field data from real visitors.

## Artifact
GitHub Actions artifact: `live-production-lighthouse-reports` (six raw JSON reports; 14-day retention).

Workflow run: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51366465771

## Safety
This workflow is read-only. It does not deploy, change DNS, edit production files or merge any pull request.

## Conclusion
The production target is not yet met across devices. Mobile is effectively at 99; desktop requires focused diagnosis. The audit workflow and this report are on PR #11, which remains open and unmerged.
