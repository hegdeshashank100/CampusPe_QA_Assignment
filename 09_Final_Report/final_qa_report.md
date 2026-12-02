# CampusPe Software Testing Internship Assignment – Final QA Report

---

## 1. Title Page
- **Project:** CampusPe Software Testing Internship Assignment
- **Application Under Test:** CampusPe (Pre-Production Environment)
- **Target Web URL:** `https://preprod-5927.campuspe.com/`
- **Target API URL:** `https://api-preprod.campuspe.com/`
- **Testing Scope:** Manual, Functional, Exploratory, Smoke, Regression, Usability, Auth, Playwright JS Automation, API, UI/UX, Responsive, Accessibility & Non-Destructive Security/Performance
- **Report Date:** 2026-12-02
- **Author Role:** Senior Software QA Engineer / QA Analyst

---

## 2. Project Overview
CampusPe is a web platform designed to connect students/candidates, colleges, and employers across India via AI-assisted opportunity discovery, a live aggregated job search feed (`4,000+` openings), SEO category directories (`/explore`), and role-specific onboarding flows. This report presents an independent, evidence-backed quality evaluation of CampusPe's pre-production release prior to production deployment.

---

## 3. Testing Objectives
1. Validate end-to-end functionality and reliability of all publicly accessible workflows on `https://preprod-5927.campuspe.com/`.
2. Verify form validation, authentication boundaries, API contracts, and SPA routing resilience using synthetic data only.
3. Identify, reproduce, and triage defects with concrete visual and network evidence.
4. Establish a reusable Playwright Page Object Model (POM) automation suite and Postman API collection.
5. Assess UI/UX, multi-viewport responsiveness, basic accessibility, and release readiness.

---

## 4. Application Modules Discovered
1. **Landing Page & Marketing Hub (`/`):** Header navigation, persona hero cards (`College`, `Job`, `Hiring`), Opportunity Feed showcase, AI Resume/JD Matchmaker widgets, App preview carousel, and footer.
2. **Authentication & Role Modals (`/`):** `Sign In` (`Welcome Back !`), `Reset Password`, `Sign Up` role picker (`Welcome to CampusPe`), and `Create Account` (`Candidate`).
3. **Live Job Search (`/jobs/`):** Aggregated feed (`4,302` jobs banner observed), Job Type & Geography pills, `Work Mode`/`Experience`/`Sort By`/`Salary`/`Posted` filters, keyword & location search, `Load more jobs` pagination, Job Details dialog (`?job=`), `Auto Apply` auth gate, and WhatsApp Community modal.
4. **Explore Directory (`/explore`, `/explore/internships`, `/explore/full-time-jobs`):** Job type, city, and field directory pages (`4,016` indexed roles).
5. **Individual Job Detail SEO Page (`/job/<encoded_id>/<slug>`):** Job description, employer source attribution, external apply link, and similar jobs.
6. **Coming Soon Waitlist Pages (`/coming-soon/college`, `/coming-soon/company`):** Email waitlist signup (`Notify Me`) for upcoming portals.

---

## 5. Testing Scope
- **In Scope:** All public UI workflows, form/boundary validation, unauthenticated auth/session checks, live job filtering/search/pagination, `/explore` & `/job/*` pages, discovered public APIs, responsive viewports (`375×812` to `1920×1080`), accessibility basics, and non-destructive security/performance observations.
- **Out of Scope / Blocked:** Production (`www.campuspe.com`), submitting real job applications, high-volume load tests, intrusive security scans, and **post-login candidate dashboard/profile/resume persistence** (`BLOCKED` due to no supplied pre-production test credentials or OTP).

---

## 6. Test Environment
- **OS:** Windows 11 (PowerShell 5.1)
- **Browsers Executed:** Google Chrome 158 (via CDP `127.0.0.1:9222`) and Playwright Chromium 159 (`chromium-1255`)
- **Automation Framework:** `@playwright/test ^1.52.0` (JavaScript, POM, HTML/JSON reporters, failure screenshots, retry traces)
- **API Tools:** Playwright `APIRequestContext` + Postman Collection v2.1
- **Data Policy:** 100% synthetic data (`qa.synthetic.nonexistent.2026@example.test`, `9000000000`, `React`, `Bengaluru`).

---

## 7. Testing Methodology
Testing followed a phased lifecycle: (1) Live browser reconnaissance, (2) Strategy & risk planning, (3) 38 non-redundant test cases across positive/negative/boundary/edge/integration/auth scenarios, (4) Real browser execution with console/network capture, (5) Defect logging with screenshot evidence, (6) Playwright POM automation, (7) Authorized API validation, (8) UI/UX, responsive & accessibility audits, and (9) Result synthesis and release gating.

---

## 8. Test Case Summary
| Category | Planned | Executed (`PASS` + `FAIL`) | `PASS` | `FAIL` | `BLOCKED` | `NOT TESTED` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Manual & Auth Test Suite** | 38 | 34 | 24 | 10 | 4 | 0 |

**Pass Percentage Formula:**
$$\text{Pass Rate} = \frac{\text{PASS}}{\text{PASS} + \text{FAIL}} \times 100 = \frac{24}{24 + 10} \times 100 = \mathbf{70.59\%}$$

*(The 4 `BLOCKED` cases — `TC-020`, `TC-021`, `TC-022`, `TC-032` — are excluded from the denominator and reported separately.)*

---

## 9. Manual Execution Results by Module
| Module | Total | PASS | FAIL | BLOCKED | Pass Rate (Executed) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Landing Page (`/`) | 9 | 4 | 5 | 0 | 44.44% |
| Authentication & Registration | 13 | 9 | 1 | 3 | 90.00% |
| Live Job Search (`/jobs/`) | 11 | 8 | 2 | 1 | 80.00% |
| Explore & SEO Job Detail | 2 | 2 | 0 | 0 | 100.00% |
| Coming Soon & Routing | 3 | 1 | 2 | 0 | 33.33% |
| **Total** | **38** | **24** | **10** | **4** | **70.59%** |

---

## 10. Confirmed Defects
| Bug ID | Severity | Priority | Module | Summary |
| :--- | :---: | :---: | :--- | :--- |
| **BUG-001** | `HIGH` | `P1` | Registration | Sign Up `"I’m Hiring"` routes to `/coming-soon/college` instead of `/coming-soon/company`. |
| **BUG-002** | `HIGH` | `P1` | Routing | Direct GET / page refresh on `/coming-soon/college` & `/coming-soon/company` returns HTTP 404. |
| **BUG-003** | `MEDIUM` | `P2` | Landing Page | `"Find Candidates Now"` CTA silently scrolls upward with zero search or modal action. |
| **BUG-004** | `MEDIUM` | `P2` | Footer | 15 footer links use placeholder `href="#"`; `Privacy Policy` links to production `www.campuspe.com`. |
| **BUG-005** | `MEDIUM` | `P2` | Live Job Search | Active `"India"` filter surfaces non-India roles (`Nordics`, `San Antonio Metro Area`). |
| **BUG-006** | `MEDIUM` | `P2` | Landing Page | Opportunity Feed filter pills are non-interactive `<span>` elements (`cursor: auto`). |
| **BUG-007** | `MEDIUM` | `P3` | Routing | Unmapped routes (`/nonexistent-qa-route-404`, `/dashboard`) show raw Chrome HTTP 404 page. |
| **BUG-008** | `LOW` | `P3` | Live Job Search | External `gstatic.com/faviconV2` 404 console errors & broken company `<img>` elements on `/jobs/`. |
| **BUG-009** | `LOW` | `P3` | Landing Copy | Stray `</>` JSX text in `"I'm Hiring"` hero card; typo `"global exposer"` in IIM Bangalore card. |
| **BUG-010** | `LOW` | `P3` | Auth API | `GET /api/auth/me` shares rate-limit window and returns `HTTP 429` temporarily after burst auth calls. |

---

## 11. Severity & Priority Analysis
- **Critical:** `0` | **High (`P1`):** `2` (`20%`) | **Medium (`P2`–`P3`):** `5` (`50%`) | **Low (`P3`):** `3` (`30%`).
- **Most Problematic Modules:** Routing/SPA hosting (`33.33%` pass rate) and Landing Page interactive/footer elements (`44.44%` pass rate).

---

## 12. Automation Framework
Implemented in `05_Playwright_Automation/` using JavaScript and `@playwright/test ^1.52.0` with a Page Object Model (`LandingPage`, `AuthModalPage`, `JobsPage`, `ExplorePage`), custom fixtures, synthetic test data, HTML & JSON reporters, `screenshot: 'only-on-failure'`, and `trace: 'on-first-retry'`.

---

## 13. Automation Execution Results
- **Command:** `npx playwright test` (Chromium 159, 1 worker, 1 retry)
- **Total Automated Tests:** `10`
- **Passed:** `8`
- **Failed:** `2` (explicit defect-detection assertions catching **`BUG-001`** and **`BUG-002`**)
- **Skipped:** `0` | **Flaky:** `0`
- **Execution Duration:** `84.07s` (`84,068.5 ms`)
- **Artifacts:** HTML report at `05_Playwright_Automation/reports/html-report/index.html`, failure screenshots in `05_Playwright_Automation/screenshots/`, retry traces in `05_Playwright_Automation/traces/`.

---

## 14. API Testing Results
- **Direct HTTP Client (`APIRequestContext`):** `10` cases executed. `API-01` (`GET /api/auth/me` → `200`, `{"data":{"user":null}}`) and `API-02` (`POST /api/auth/me` → `404 NOT_FOUND`) **PASSED**. `API-03`–`API-10` (`/api/jobs/live*`) returned **`HTTP 403`** (`"Automated access to CampusPe is not allowed"`) and are recorded as **BLOCKED** for standalone non-browser clients.
- **Browser Network Observation:** In live Chrome/Playwright sessions, `GET /api/jobs/live` (`200 OK`) and `POST /api/jobs/live/track` (`204 No Content`) functioned properly across filtering, search, and pagination.
- **Deliverables:** Valid Postman v2.1 collection (`06_API_Testing/postman_collection.json`) and sanitized environment template (`environment_template.json`).

---

## 15. Authentication Testing
- Verified `Sign In` empty/malformed email gating, `Show password` toggle, `Reset Password` validation, `Candidate` Sign Up field/length (`8–64` chars)/Terms validation, unauthenticated `Auto Apply` gating, and `GET /api/auth/me` session isolation.
- Post-login session persistence, protected dashboard/profile access, and logout (`TC-020`–`TC-022`) remain **BLOCKED** pending authorized test credentials/OTP.

---

## 16. UI/UX Findings
Clean visual design system, crisp mobile mockups, and intuitive `/jobs/` filter chips are offset by Landing Page false affordances (`BUG-006` static tabs, `BUG-003` dead CTA), `BUG-004` placeholder `#` footer links, `BUG-009` copy artifacts, and `BUG-008` missing favicon fallbacks.

---

## 17. Responsive Testing
Tested across **5 viewports** (`375×812`, `390×844`, `768×1024`, `1366×768`, `1920×1080`) on `/` and `/jobs/`:
- **0px horizontal overflow** across all 10 viewport/route combinations.
- **0 clipped elements**; mobile hamburger menu (`Open menu`) displays cleanly at `≤768px` and hides at `≥1366px`.

---

## 18. Accessibility Findings
- **Passed:** `<html lang>` set (`en` / `en-IN`), single `<h1>` per page, `0` missing `alt` attributes, `0` unlabeled form inputs, `0` unnamed buttons, visible `Tab` focus rings.
- **Gaps:** `h1 → h4` skipped heading level on `/`, `2` unnamed anchor links (`<a>` with no text or `aria-label`) on `/`, no skip-to-content link, and static `<span>` feed tabs unreachable via keyboard.

---

## 19. Compatibility Findings
- **Executed:** Google Chrome 158 (Windows 11) and Playwright Chromium 159.
- **Not Tested:** Mozilla Firefox and Apple WebKit/Safari (binaries not installed in local environment).

---

## 20. Additional Testing (Non-Destructive Security & Performance)
- **Security Headers:** Strong headers observed (`strict-transport-security`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy`, `content-security-policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action ...`), though CSP lacks `script-src`. API CORS is strictly scoped to `https://preprod-5927.campuspe.com`.
- **Page Load Performance (Cold Single-User):** `/explore` (`856ms` networkIdle, `251ms` TTFB) is fastest; `/jobs/` (`3883ms` networkIdle, `811ms` TTFB) and `/` (`4466ms` networkIdle, `1084ms` TTFB) load comfortably under 5s.
- **AI Accuracy / Chrome Extension:** Not executed (`AI JD Matchmaker` `Find Candidates Now` failed to trigger any response [`BUG-003`]; no authorized Chrome extension provided).

---

## 21. Limitations
1. Authenticated candidate/college/employer dashboards (`TC-020`–`TC-022`) could not be tested without pre-production credentials/OTP.
2. Standalone Postman/`APIRequestContext` calls to `/api/jobs/live*` were blocked by `HTTP 403` anti-scraping middleware.
3. Cross-browser testing was restricted to Chrome/Chromium (`Firefox` and `WebKit` not installed).

---

## 22. Risks
- **Employer Drop-Off (`BUG-001`):** Employers clicking `Sign Up → I’m Hiring` land on the College waitlist page.
- **Broken Waitlist Deep Links (`BUG-002`):** Shared or refreshed `/coming-soon/*` URLs return HTTP 404.
- **Unverified Post-Login Flows:** Candidate profile, resume parsing persistence, and Auto Apply submission remain unverified end-to-end.

---

## 23. Recommendations
1. Fix `BUG-001` and `BUG-002` immediately before any public or partner release.
2. Resolve `BUG-003`–`BUG-007` (dead `Find Candidates Now`, placeholder `#` footer links, static Opportunity Feed tabs, geo-filter leakage, and branded 404).
3. Add client-side `onError` monogram fallbacks for company favicons (`BUG-008`) and clean copy typos (`BUG-009`).
4. Decouple `GET /api/auth/me` rate limiting from login `POST` throttling (`BUG-010`).
5. Provide pre-production test credentials/OTP for authenticated E2E sign-off and run Firefox/WebKit regression.

---

## 24. Release Readiness Assessment
**Decision: NO-GO (Hold for P1 Fixes).**
While core public job browsing (`/jobs/`, `/explore`, `/job/*`) and pre-auth modal validations are stable and responsive, **two High-severity routing defects (`BUG-001`, `BUG-002`)** plus multiple incomplete landing-page links/CTAs (`BUG-003`, `BUG-004`, `BUG-006`) and unverified authenticated workflows prevent recommending immediate production promotion.

---

## 25. Conclusion
CampusPe pre-production demonstrates a solid foundation in live job aggregation, responsive layout engineering, and HTTP security headers, but requires targeted fixes to onboarding routing, SPA server fallback configuration, landing-page interactivity, and authenticated test coverage before production launch.
