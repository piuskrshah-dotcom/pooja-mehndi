# Phase 7F — Font Swap and Layout Stability

Date: 2026-12-23

## Evidence
Three mobile Lighthouse runs on Phase 7E produced a median Performance 88, Accessibility 100, Best Practices 100, SEO 100, FCP 1.127 s, LCP 3.349 s, TBT 104 ms, CLS 0.121 and Speed Index 1.127 s.

CLS was consistently 0.110–0.121. The layout-shift audit identified the hero .stack as the shifting element. Its sub-items attributed the shift to web-font loads including DM Sans, Great Vibes and Fraunces. The layout shift was therefore not a random one-run fluctuation.

## Change
Changed the Google Fonts CSS request display strategy from swap to optional for the existing font families. This aims to avoid a late font replacement after fallback text has already laid out, while preserving the same font families when they are available promptly.

## Risk and verification
- The fallback font may remain in use on slow connections if the web font is not ready promptly. This is an intentional trade-off to avoid a late layout jump.
- No font family has been removed and no page structure or content has changed.
- Lighthouse and static validation must pass before this change can be considered.
- Compare CLS, LCP, and visual typography on mobile and desktop. Revert if font rendering is inconsistent or the layout remains unstable.

## Next
If CLS improves, retain only if typography remains visually acceptable. Then investigate the LCP hero lead paragraph and JavaScript opportunities independently.
