# Release Readiness & Recommendations – CampusPe Pre-Production

- **Target Environment:** `https://preprod-5927.campuspe.com/`
- **Assessment Date:** 2026-12-02
- **Recommended Release Decision:** **NO-GO (Conditional Hold until P1 Blockers & High-Visibility Dead Flows Are Resolved)**

---

## 1. Release Gate Summary

| Gate Criterion | Current Status | Notes |
| :--- | :---: | :--- |
| Public Landing, `/jobs/`, `/explore` Rendering | **PASS** | Stable HTTP 200 loads, `0` uncaught JS exceptions, `0px` horizontal overflow across mobile/tablet/desktop. |
| Core Job Search & Filtering | **PASS (with Minor Gap)** | Keyword search, Job Type pills, Work Mode, Sort By, pagination, and `?job=` URL sync work; `India` filter surfaces 2 non-India roles (`BUG-005`). |
| Onboarding & Waitlist Routing | **FAIL** | `Sign Up → I’m Hiring` routes to College waitlist (`BUG-001`); direct load/refresh on `/coming-soon/*` returns HTTP 404 (`BUG-002`). |
| Landing Page Interactive CTAs & Footer | **FAIL** | `Find Candidates Now` fails silently (`BUG-003`); Opportunity Feed tabs are non-interactive `<span>` (`BUG-006`); 15 footer links point to `#` (`BUG-004`). |
| Authenticated Candidate Workflows | **BLOCKED (Unverified)** | Cannot confirm post-login dashboard, resume upload persistence, or logout because no test credentials/OTP were supplied. |

---

## 2. Prioritized Remediation Roadmap

### Must-Fix Before Release (P1 – High Severity)
1. **Fix `BUG-001` (Employer Sign-Up Misrouting):** Update the `I’m Hiring` role card click handler inside the `Sign Up` modal so it routes to `/coming-soon/company` instead of `/coming-soon/college`.
2. **Fix `BUG-002` (SPA Fallback Routing 404):** Configure the web server / CDN rewrite rules so direct GET requests and browser refreshes on `/coming-soon/college`, `/coming-soon/company`, and other valid SPA routes serve `index.html` with HTTP 200.

### Recommended Before Public Launch (P2 – Medium Severity)
3. **Fix `BUG-003` (`Find Candidates Now` Action):** Wire the JD matchmaker button to either render matched sample shortlists or prompt employer waitlist/sign-up rather than silently scrolling.
4. **Fix `BUG-004` (Footer Links & Environment Isolation):** Populate real destinations for legal/policy/company links (or hide unpublished links) and update `Privacy Policy` on pre-production to avoid linking out to production `www.campuspe.com`.
5. **Fix `BUG-005` (`India` Geo Filter Leakage):** Tighten backend country/location matching on `GET /api/jobs/live?country=india` so US/Nordic territory listings are excluded.
6. **Fix `BUG-006` (Opportunity Feed Tabs):** Convert static `<span>` tabs into accessible `<button role="tab">` controls that filter the displayed preview cards, or remove tab affordance styling.
7. **Fix `BUG-007` (Branded 404 Page):** Add a React Router catch-all `<Route path="*">` page with navigation back to `/` and `/jobs/`.

### Post-Launch / Polish (P3 – Low Severity & Verification)
8. **Fix `BUG-008` & `BUG-009`:** Replace failing external `gstatic.com/faviconV2` `<img>` tags with an `onError` monogram fallback; remove stray `</>` in the Hiring hero card and correct `"global exposer"` → `"global exposure"`.
9. **Fix `BUG-010`:** Separate read-only `GET /api/auth/me` rate limiting from login `POST` brute-force protection.
10. **Complete Blocked QA Coverage:** Execute authenticated candidate regression (`TC-020`–`TC-022`), WhatsApp community opt-in validation (`TC-032`), and cross-browser Firefox/WebKit smoke runs once credentials and browsers are available.
