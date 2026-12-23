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
