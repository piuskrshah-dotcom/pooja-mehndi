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


## Automated results

All Phase 8 CI workflows completed successfully on commit `7756056fc6f329e161228ff6b3fd5e8def17203a`.

- Production smoke tests: passed. The homepage, both SEO landing pages, robots.txt, sitemap.xml, CSS, JavaScript, original image samples, AVIF samples and all same-origin homepage href/src references returned HTTP 200.
- Static website validation: passed.
- Responsive image generation: passed.
- PR preview mobile Lighthouse: passed.
- Live production Lighthouse: passed.

### Live production Lighthouse medians

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 100 | 96 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 956 ms | 924 ms |
| LCP | 956 ms | 1,008 ms |
| TBT | 33 ms | 18 ms |
| CLS | 0.000 | 0.000 |
| Speed Index | 1,123 ms | 1,126 ms |

Desktop Performance individual runs were 98, 96 and 93 (median 96). Mobile Performance runs were 99, 100 and 100 (median 100).

### Source-level booking/gallery review

Reviewed current production `app.js`:
- Gallery categories are generated from the 17-photo catalogue; filter selection redraws the gallery and updates `aria-pressed`.
- Photo viewer supports close, previous/next, Escape and arrow keys, and restores focus to the triggering tile.
- Booking flow validates required answers, date not in the past, and 10-digit Indian mobile number; it builds a WhatsApp enquiry to the configured business number.
- Booking message explicitly says the enquiry is not a confirmed appointment.
- The booking WhatsApp URL is generated using `encodeURIComponent` and opens in a new tab with `rel=noopener`.

These are source-code inspection findings, not end-to-end browser interaction tests. A real device check of the booking handoff and gallery remains necessary. The automated smoke test does not submit a form or send a WhatsApp message.

## Conclusion

The public website and key resources are reachable, static validation passes, and current live lab performance remains strong. No production website code changes are necessary from these findings. Keep performance code frozen. Manual device verification remains the final QA item before calling the website fully release-ready.
