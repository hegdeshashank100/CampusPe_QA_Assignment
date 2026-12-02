# Regression Testing Report

- **Environment:** `https://preprod-5927.campuspe.com/`
- **Execution Date:** 2026-12-02

## Scope & Context
Because this assignment is an independent single-release pre-production evaluation (no prior baseline build or code patch history was supplied), full cross-build regression comparison is **not applicable**. However, **core regression checks** were re-executed across repeated runs (initial reconnaissance, manual execution, targeted re-verification, and Playwright automated execution) to confirm stability and rule out transient flakiness.

## Repeated-Run Consistency Findings
| Area Re-Verified | Consistent Across Runs? | Notes |
| :--- | :---: | :--- |
| Landing Page `/` HTTP 200 & Hero Render | Yes | Passed across all runs (`0` page errors). |
| Sign Up `I’m Hiring` → `/coming-soon/college` Bug | Yes | Reproduced identically in recon, manual execution, and Playwright automation. |
| Direct GET `/coming-soon/college` & `/coming-soon/company` 404 | Yes | Reproduced identically on every direct load / reload. |
| `/jobs/` Feed, Filters, Search & `?job=` Sync | Yes | `GET /api/jobs/live` 200 and filtering remained consistent across runs. |
| `/explore`, `/explore/internships`, `/job/<slug>` | Yes | Consistently returned HTTP 200. |
| `/api/auth/me` Rate Limit Sensitivity | Intermittent (Time-Window) | Returns HTTP 200 normally; switches to HTTP 429 during rapid multi-request bursts. |
