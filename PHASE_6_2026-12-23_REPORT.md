# Phase 6 — Automated Static-Site Validation

**Date:** 2026-12-23  
**Branch:** `site-validation-phase-6`  
**Base:** `main`

## Scope
Add a lightweight, dependency-free validation layer for the existing static website. This phase does not redesign pages, change business content, alter booking behaviour, or modify production hosting.

## Changes
- Added `scripts/validate_site.py` using Python's standard library.
- Added `.github/workflows/validate-site.yml` to run checks on pull requests and pushes to `main`.
- The validator checks each HTML page for exactly one H1, title, non-empty meta description and canonical link; duplicate IDs; missing image alt attributes; malformed JSON-LD; and missing local file references.
- It also checks that `sitemap.xml` exists, contains valid HTTP(S) locations that map to local files, and is referenced from `robots.txt`.
- GitHub Actions additionally runs `node --check app.js`.

## Verification status
- Files were created on the feature branch and committed.
- The workflow is configured to execute the validator in GitHub Actions.
- **Verified in GitHub Actions:** workflow run #1 completed successfully (run ID `51218192891`; conclusion `success`) for this pull request's submitted commit. This confirms the Python validator and `node --check app.js` completed successfully in the hosted runner.
- These checks are structural safeguards; they do not replace browser testing, accessibility testing, Lighthouse, or a booking-flow test.

## Deployment
No production branch or live website was changed. Merge only after reviewing the pull request and confirming the automated run passes.
