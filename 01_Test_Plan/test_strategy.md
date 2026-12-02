# CampusPe QA Test Strategy

## 1. Test Objectives
1. Independently validate the functional correctness, reliability, and usability of CampusPe's pre-production web application (`https://preprod-5927.campuspe.com/`) and its exposed API endpoints (`https://api-preprod.campuspe.com/`).
2. Identify reproducible defects across navigation, routing, filtering, form validation, API contracts, UI/UX, responsiveness, and accessibility, prioritized by user and business impact.
3. Build a maintainable Playwright JavaScript automation suite and Postman/API test suite to verify core user journeys continuously without relying on brittle selectors or synthetic guesswork.
4. Provide an evidence-backed production-readiness assessment ahead of release.

## 2. Testing Types & Approach
- **Smoke Testing:** Verify critical paths (`/`, `/jobs/`, `/explore`, `/job/*`, Sign In/Sign Up modal availability) render with HTTP 200 and zero fatal runtime errors.
- **Functional Testing:** Validate filtering, search, pagination, modal state transitions, URL query sync (`?job=...`), and waitlist/auth form controls.
- **Negative, Boundary & Edge-Case Testing:** Test empty submissions, malformed emails, short/long passwords, invalid mobile numbers, special characters in search, extreme pagination offsets, and direct navigation to SPA/unknown routes.
- **Exploratory Testing:** Time-boxed chartered sessions investigating landing interactive widgets, job-feed geographic accuracy, WhatsApp modal behaviour, and SPA routing edge cases.
- **Integration Testing:** Verify frontend UI actions trigger and accurately render backend responses (`GET /api/jobs/live`, `POST /api/jobs/live/track`, `GET /api/auth/me`).
- **Regression Testing:** Re-verify key routing and UI behaviours in automated Playwright suites across repeated runs.
- **End-to-End Testing:** Validate multi-step journeys (`/` → `/jobs/` → filter → `View Details` → close; `/` → `/explore` → `/explore/internships` → `/job/<slug>`).
- **Usability, UI/UX & Accessibility Testing:** Evaluate typography, copy accuracy, broken assets, keyboard navigation, focus visibility, form labels, heading hierarchy, and responsive layouts (`375×812`, `390×844`, `768×1024`, `1366×768`, `1920×1080`).
- **API Testing:** Validate HTTP status codes, JSON schemas, content types, query parameter filtering, error handling, and authentication guards via Playwright `APIRequestContext` and Postman collection.
- **Authentication & Authorization Testing:** Verify unauthenticated `GET /api/auth/me` state, Sign In/Sign Up/Forgot Password form controls, invalid credential handling (synthetic non-existent test email), and auth gating on protected actions without bypassing controls.
- **Non-Destructive Security & Performance Observation:** Inspect observable HTTP security headers, cookie flags, sensitive data exposure in public responses, and browser page-load timings.

## 3. Test Environment
- **Target Web URL:** `https://preprod-5927.campuspe.com/`
- **Target API URL:** `https://api-preprod.campuspe.com/`
- **OS:** Windows 11 / PowerShell 5.1
- **Browsers:** Google Chrome 158 (via CDP) and Playwright Chromium 159 (`chromium-1255`); cross-browser check on Firefox/WebKit subject to local browser installation.
- **Automation Stack:** Playwright Test (`@playwright/test ^1.52.0`), JavaScript (ESM/CommonJS), Node.js `v24.0.0`.
- **API & Reporting Tools:** Playwright `APIRequestContext`, Postman Collection v2.1 format, Python 3.12 (`openpyxl`, `reportlab`) for Excel/PDF deliverables.
- **Test Data Policy:** 100% synthetic test data (`qa-synthetic-user@example.test`, dummy search strings); zero real user PII, zero real job submissions, zero stored secrets.

## 4. Entry & Exit Criteria
### Entry Criteria
- Pre-production URL `https://preprod-5927.campuspe.com/` is reachable and serves HTTP 200 on `/`.
- Local Node.js, Playwright, and Chromium runtime are installed and verified.
- Reconnaissance inventory (`application_exploration.md`) is completed from live observation.

### Exit Criteria
- All planned in-scope test cases are executed and truthfully classified (`PASS`, `FAIL`, `BLOCKED`, or `NOT TESTED`).
- Every `FAIL` and confirmed bug has reproducible steps and captured screenshot/log evidence.
- Playwright automation suite executes cleanly with generated HTML report and failure screenshots/traces configured.
- API test suite is executed against live pre-production endpoints and exported as valid Postman JSON.
- Final QA Report, Excel summaries, and release recommendation reflect exact verified counts (`PASS / (PASS + FAIL) * 100`).

## 5. Assumptions & Limitations
- Authenticated student/college/employer dashboards remain **BLOCKED** unless valid pre-production credentials/OTPs are provided.
- Destructive mutations (creating real accounts, submitting real job applications, spamming waitlist endpoints) are avoided or restricted to negative/validation checks and single-user-approved safe actions.
- Cross-browser testing on Firefox/WebKit depends on whether those binaries are installed and executable in the project timebox.
