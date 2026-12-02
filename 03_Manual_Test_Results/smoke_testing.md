# Smoke Testing Report

- **Environment:** `https://preprod-5927.campuspe.com/`
- **Execution Date:** 2026-12-02
- **Browser:** Google Chrome 158 (via CDP)

## Summary
Smoke testing verified core reachability, initial rendering, and primary entry points across the landing page, job search feed, explore directory, and authentication modals.

| Test Case ID | Feature | Status | Observed Outcome |
| :--- | :--- | :--- | :--- |
| **TC-001** | Landing Page Load (`/`) | `PASS` | HTTP 200; H1 `"Connect 10X Faster."` visible; 0 console errors. |
| **TC-010** | Sign In Modal Open | `PASS` | `Welcome Back !` modal opens; inputs visible; `Sign In` submit initially disabled. |
| **TC-012** | Invalid Login Rejection | `PASS` | Synthetic credentials rejected cleanly with HTTP 429 rate-limit message (`"Too many tries in a short time. Please wait a minute"`), no crash or stack trace. |
| **TC-015** | Sign Up Role Selection | `FAIL` | `Candidate` & `College` work, but **`I’m Hiring` routes to `/coming-soon/college`** instead of `/coming-soon/company`. |
| **TC-019** | Unauthenticated `/api/auth/me` | `PASS` | Returns HTTP 200 `{"data":{"user":null}}` in clean session; no stored auth tokens. |
| **TC-023** | Live Job Feed (`/jobs/`) | `PASS` | 20 job cards loaded cleanly; `GET /api/jobs/live` returned HTTP 200. |
| **TC-026** | Keyword & Location Search | `PASS` | Search button enabled on input (`React`, `Bengaluru`); returned HTTP 200 results. |
| **TC-030** | Job Details Modal & `?job=` Sync | `PASS` | Modal opened with full JD, synced URL `?job=...`, and closed via `aria-label="Close"`. |
| **TC-031** | Unauthenticated `Auto Apply` Gate | `PASS` | Clicking `Auto Apply` while logged out opened auth prompt instead of submitting an application. |

## Smoke Verdict
Core public browsing (`/`, `/jobs/`, `/explore`) and job search are operational, **but onboarding routing (`TC-015`) has a high-severity defect** that blocks employer sign-up intent.
