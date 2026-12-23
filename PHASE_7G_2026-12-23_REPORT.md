# Phase 7G — Hero LCP Rendering

Date: 2026-12-23

## Phase 7F verified results
Three mobile Lighthouse runs completed successfully: Performance 91, 93, 93 (median 93); Accessibility 100; Best Practices 100; SEO 100. Median FCP 903 ms, LCP 3287 ms, TBT 61 ms and CLS 0.000. All three runs recorded CLS 0.000.

## LCP finding
Lighthouse consistently identifies the homepage hero lead paragraph (`main#app > section.hero > div > p.lead`) as the LCP element. The hero section carries the shared `.fade` class. CSS applies a 600 ms entrance animation that starts at opacity zero and translates the content vertically. This is a plausible avoidable delay for the LCP text and warrants a targeted experiment.

## Change
Disable the entrance animation only for `.hero.fade`. Other `.fade` sections retain their existing animation. This preserves page structure, typography, images and booking behaviour while allowing the main hero content to render immediately.

## Verification
Run static validation and three independent mobile Lighthouse audits. Compare LCP and Performance median. Review desktop/mobile appearance. If the change causes visual regression or no meaningful benefit, revert it. No production deployment.
