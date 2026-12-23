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

## Results — pre-optimisation production baseline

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

## Findings from raw reports

1. **The live site is still serving original JPEG portfolio images.** Lighthouse's live network records show requests such as `p06.jpg` and `p01.jpg`, rather than the responsive AVIF/WebP variants developed in the unmerged image-optimisation branch. The production site therefore does not yet contain those proposed image changes.
2. **Image delivery is the clearest measured optimisation opportunity.** Lighthouse estimated approximately 996–1,008 KiB of potential image-delivery savings in the sampled runs. This is an audit estimate, not a guaranteed reduction in page weight or a measured score gain.
3. **LCP element varies between runs.** Two desktop traces identify the hero lead paragraph (`main#app > section.hero > div > p.lead`) as LCP. Another identifies the hero image `p03.jpg`. The mobile trace inspected also identifies a hero portfolio image. This explains why one fixed LCP assumption would be unsafe.
4. **Main-thread blocking is low.** Median TBT is 23 ms mobile and 24 ms desktop. The evidence does not support broad JavaScript removal as the first intervention.
5. **Layout stability is good.** Median CLS is 0.000 mobile and 0.006 desktop.

## Interpretation and next investigation
- The live mobile site is close to the target, with a Performance median of 99 and zero measured layout shift.
- Desktop is the main performance gap: median Performance 68 and LCP 4.0 seconds.
- Responsive portfolio image delivery has now been implemented and deployed, preserving all 17 original JPEG photographs as fallbacks and keeping the visual layout unchanged.
- Next, investigate why desktop LCP alternates between hero text and the hero image. Do not apply a blanket preload or animation change without checking which element is actually LCP in repeat runs.
- Do not make speculative CSS/JS changes or remove visual features to chase a score. Validate visual quality, booking flow and mobile behaviour alongside Lighthouse.
- Lighthouse's simulated lab results vary between runs and are not a substitute for field data from real visitors.

## Artifact
GitHub Actions artifact: `live-production-lighthouse-reports` (six raw JSON reports; 14-day retention).

Workflow run: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51366465771

## Deployment record
- Phase 7A through Phase 7H changes have been merged into `main`.
- GitHub Pages build and deployment workflow run: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51368099150
- Deployment job completed successfully on 2026-12-23.
- Static-site validation on the final deployed commit completed successfully: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51368035569
- Final deployed commit: `248b919cf8f1532d3fc1ef11e19883d8d0721af6`.

## Post-deployment verification still required
The six-run Lighthouse results above are the pre-change production baseline. A fresh live-domain Lighthouse run and a visual/booking regression check have not yet been completed after the deployment. Do not present the baseline scores as post-deployment results.

## Safety
The audit workflow itself is read-only. Production code changes were deployed through the approved pull-request merges and GitHub Pages deployment workflow.

## Conclusion
The optimisation changes are merged and the GitHub Pages deployment job succeeded. The pre-change baseline was mobile Performance 99 and desktop Performance 68. Post-deployment performance must be measured separately before claiming the new scores.


## Phase 7I — post-deployment live audit

Date: 2026-12-23

A fresh three-run mobile and three-run desktop Lighthouse audit was run against the live domain after the Phase 7A–7H deployment. All six runs completed and the raw reports were uploaded as artifact `live-production-lighthouse-reports` (artifact ID `17678605536`).

| Metric | Mobile median | Desktop median |
|---|---:|---:|
| Performance | 99 | 93 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 944 ms | 968 ms |
| LCP | 1,576 ms | 1,546 ms |
| TBT | 106 ms | 67 ms |
| CLS | 0.000 | 0.000 |
| Speed Index | 1,008 ms | 1,078 ms |

Run-to-run Performance scores: mobile 99, 100, 99; desktop 96, 91, 93. These are controlled GitHub Actions Lighthouse lab results and are not directly interchangeable with a PageSpeed Insights run on a different device/network/time. The user's separate PageSpeed Insights screenshot showed mobile Performance 94 and LCP 3.0 seconds; treat that as a separate sample, not a contradiction.

The post-deployment controlled audit shows a substantial improvement over the pre-deployment production baseline (mobile 99 / desktop 68 Performance; desktop LCP 4,013 ms). Desktop median Performance is now 93 and median LCP 1,546 ms. Mobile median Performance remains 99 with LCP 1,576 ms. Accessibility, Best Practices, SEO and CLS remain excellent.

The user-provided PageSpeed screenshot highlights additional opportunities: estimated 71 KiB image-delivery savings, estimated 206 KiB cache-lifetime savings, a 616 ms CSS dependency path, and a 670 ms LCP element render delay. The LCP screenshot preview identifies the hero lead paragraph. Forced reflow entries in `app.js` total approximately 43 ms in the sampled trace and are not currently a priority compared with LCP rendering and image sizing. Cache lifetime improvements may be constrained by GitHub Pages response headers; verify actual headers before proposing a hosting migration.

Workflow: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51369184871
Artifact: https://github.com/piuskrshah-dotcom/pooja-mehndi/actions/runs/51369184871/artifacts/17678605536

## Phase 7I conclusion
Post-deployment controlled lab results: mobile Performance median 99, desktop median 93. The deployment has materially improved desktop performance. Remaining work should focus on validating the LCP element/render delay and responsive image sizing using the raw reports, then re-test. Do not claim that the user's PSI 94 screenshot and the controlled CI median are identical test conditions.
