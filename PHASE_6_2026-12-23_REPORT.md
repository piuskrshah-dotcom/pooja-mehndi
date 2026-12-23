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
- **Not yet verified:** a completed GitHub Actions run. The validator has not been run against a checked-out repository in this environment, so this phase is submitted for CI verification rather than described as locally test-passed.
- These checks are structural safeguards; they do not replace browser testing, accessibility testing, Lighthouse, or a booking-flow test.

## Deployment
No production branch or live website was changed. Merge only after reviewing the pull request and confirming the automated run passes.
