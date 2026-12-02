# Confirmed Defects Report – CampusPe Pre-Production

- **Environment:** `https://preprod-5927.campuspe.com/`
- **API Backend:** `https://api-preprod.campuspe.com/`
- **Browser:** Google Chrome 158 (1366×768)
- **Test Date:** 2026-12-02

---

## Summary by Severity & Priority

| Severity | Count | Bug IDs |
| :--- | :---: | :--- |
| **CRITICAL** | 0 | — |
| **HIGH** | 2 | `BUG-001`, `BUG-002` |
| **MEDIUM** | 5 | `BUG-003`, `BUG-004`, `BUG-005`, `BUG-006`, `BUG-007` |
| **LOW** | 3 | `BUG-008`, `BUG-009`, `BUG-010` |
| **Total** | **10** | |

---

## Detailed Bug Reports

### BUG-001: Sign Up Modal `"I’m Hiring"` Routes to College Waitlist Instead of Company Waitlist
- **Module:** Registration / Onboarding (`Sign Up` Modal)
- **Environment:** `https://preprod-5927.campuspe.com/`
- **Browser:** Google Chrome 158
- **Preconditions:** Unauthenticated user on landing page `/`.
- **Reproduction Steps:**
  1. Click `Sign Up` in the top navigation bar.
  2. In the `"Welcome to CampusPe"` role modal, click **`I’m Hiring`**.
- **Expected Result:** User is navigated to `/coming-soon/company` (Employer/Hiring waitlist).
- **Actual Result:** User is navigated to `/coming-soon/college` displaying **"CampusPe for College"** (`Coming Soon - Get Notified When we Launch`).
- **Severity:** `HIGH` | **Priority:** `P1`
- **User Impact:** Employers attempting to sign up are misdirected to the college waitlist, losing employer leads and causing role confusion.
- **Reproducibility:** 100% (3/3 attempts)
- **Screenshot Evidence:** [16_signup_hiring_dest.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/16_signup_hiring_dest.png)
- **Additional Observations:** By contrast, clicking `Join Waitlist` on the Hero `"I'm Hiring"` card correctly routes to `/coming-soon/company`, proving `/coming-soon/company` exists in the SPA router and the modal button handler points to the wrong route.

---

### BUG-002: Direct URL Navigation or Page Refresh on `/coming-soon/college` and `/coming-soon/company` Returns HTTP 404
- **Module:** Routing / Hosting Configuration
- **Environment:** `https://preprod-5927.campuspe.com/coming-soon/college`, `/coming-soon/company`
- **Browser:** Google Chrome 158
- **Preconditions:** None.
- **Reproduction Steps:**
  1. Navigate from `/` to `/coming-soon/college` via `Join Waitlist` (renders via `history.pushState`), **OR** open `https://preprod-5927.campuspe.com/coming-soon/college` directly in the address bar.
  2. Press `F5` / Reload (or load directly).
- **Expected Result:** Server falls back to `index.html` with HTTP 200 and renders the Coming Soon waitlist page.
- **Actual Result:** Server responds with **HTTP 404** (`net::ERR_HTTP_RESPONSE_CODE_FAILURE`), displaying Chrome's default `"This preprod-5927.campuspe.com page can't be found"`. Same occurs on `/coming-soon/company`.
- **Severity:** `HIGH` | **Priority:** `P1`
- **User Impact:** Bookmarked, shared, or refreshed waitlist links completely break for colleges and employers.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [07_coming_soon_college.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/07_coming_soon_college.png), [08_coming_soon_company.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/08_coming_soon_company.png)

---

### BUG-003: `"Find Candidates Now"` CTA in AI Matchmaker Section Performs No Search or Feedback Action
- **Module:** Landing Page (`CAMPUSPE AI MATCHMAKER`)
- **Environment:** `https://preprod-5927.campuspe.com/`
- **Browser:** Google Chrome 158
- **Preconditions:** User on `/` scrolled to the `Find candidates in seconds.` section.
- **Reproduction Steps:**
  1. Click prompt template `Frontend Eng (React)` (populates `textarea[aria-label="Job description"]`).
  2. Click **`Find Candidates Now`**.
- **Expected Result:** Executes a candidate preview/match, opens Sign Up / Employer waitlist modal, or navigates to an employer flow.
- **Actual Result:** Page silently scrolls upward (`scrollY ≈ 2197`); URL stays `/`, `0` dialogs open, and `0` API requests are fired.
- **Severity:** `MEDIUM` | **Priority:** `P2`
- **User Impact:** Recruiters trying the interactive JD matcher hit a silent dead-end with zero feedback.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [bug_find_candidates.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/bug_find_candidates.png)

---

### BUG-004: 15 Footer Links Use Placeholder `href="#"` and Privacy Policy Points to Production
- **Module:** Landing Page Footer
- **Environment:** `https://preprod-5927.campuspe.com/`
- **Browser:** Google Chrome 158
- **Preconditions:** User on `/`.
- **Reproduction Steps:**
  1. Scroll to the page footer.
  2. Inspect or click links under `For Students`, `For Colleges`, `Company`, `Legal & Policies`, and social icons.
- **Expected Result:** Every published link navigates to a valid pre-production page or section; no placeholder `#` or cross-environment links.
- **Actual Result:**
  - **15 links point to `#`:** `Part-time & Gig`, `Application Tracker`, `Admissions`, `Fee Collection`, `Placements`, `About Us`, `Blogs`, `Careers`, `Refund & Cancellation Policy`, `Cookie Policy`, `Grievance Redressal`, `Job & Internship Disclaimer`, `View all policies →`, and 2 social icon links (`target="_blank"` opening `#` in a new tab).
  - `Privacy Policy` points to production (`https://www.campuspe.com/privacy`).
- **Severity:** `MEDIUM` | **Priority:** `P2`
- **User Impact:** Users clicking legal/policy/company links hit dead anchors or jump out of pre-production to production.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [bug_footer_links.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/bug_footer_links.png)

---

### BUG-005: Non-India Job Listings Surfaced Under Active `"India"` Geography Filter
- **Module:** Live Job Search (`/jobs/`)
- **Environment:** `https://preprod-5927.campuspe.com/jobs/`
- **Browser:** Google Chrome 158
- **Preconditions:** Default `/jobs/` load (`GET /api/jobs/live?country=india&sort=recommended&limit=20&offset=0`).
- **Reproduction Steps:**
  1. Open `/jobs/`.
  2. Verify `"India"` pill is active.
  3. Inspect the returned first 20 job cards.
- **Expected Result:** Only roles located in or open to candidates in India are shown when `"India"` is selected.
- **Actual Result:** Initial `"India"` feed includes `"Lakebase Sales Specialist, Nordics"` (Databricks · Remote · Anywhere in the World) and `"Field Support Specialist - San Antonio Metro Area"` (eyebot · Remote · `₹51–68 LPA`).
- **Severity:** `MEDIUM` | **Priority:** `P2`
- **User Impact:** Reduces search relevance and misleads India-based job seekers with US/Nordic territory roles.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [04_jobs.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/04_jobs.png)

---

### BUG-006: Opportunity Feed Category Pills on Landing Page Are Static Non-Interactive Elements
- **Module:** Landing Page (`CampusPe Opportunity Feed`)
- **Environment:** `https://preprod-5927.campuspe.com/`
- **Browser:** Google Chrome 158
- **Preconditions:** User scrolled to `CampusPe Opportunity Feed` on `/`.
- **Reproduction Steps:**
  1. Click `Colleges`, `Jobs`, `Internships`, `Freelance`, or `Part-time` tabs above the feed cards.
- **Expected Result:** Tabs are accessible `<button>`/`[role="tab"]` controls that filter the preview cards on click.
- **Actual Result:** Pills are `<span>` elements (`_tab_1lvai_371`) with `cursor: auto`, `role: null`, and no click handler; feed cards do not change.
- **Severity:** `MEDIUM` | **Priority:** `P2`
- **User Impact:** False affordance causes users to think filtering is broken on the landing preview.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [01_landing_page.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/01_landing_page.png)

---

### BUG-007: Unmapped Routes Display Raw Browser 404 Screen Instead of Branded 404 Page
- **Module:** Routing / Error Handling
- **Environment:** `https://preprod-5927.campuspe.com/`
- **Browser:** Google Chrome 158
- **Preconditions:** None.
- **Reproduction Steps:**
  1. Navigate to `https://preprod-5927.campuspe.com/nonexistent-qa-route-404` or `/dashboard`.
- **Expected Result:** Application renders a branded CampusPe 404 / "Page Not Found" view with a link back to Home or Jobs.
- **Actual Result:** Raw server 404 triggers Chrome's built-in error page (`This preprod-5927.campuspe.com page can't be found`).
- **Severity:** `MEDIUM` | **Priority:** `P3`
- **User Impact:** Poor error recovery when users mistype URLs or visit stale bookmarks.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [09_404_check.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/09_404_check.png)

---

### BUG-008: Broken Company Favicon Requests Return HTTP 404 Console Errors on `/jobs/`
- **Module:** Live Job Search (`/jobs/`)
- **Environment:** `https://preprod-5927.campuspe.com/jobs/`
- **Browser:** Google Chrome 158
- **Preconditions:** None.
- **Reproduction Steps:**
  1. Open `/jobs/` with DevTools console/network active.
  2. Scroll through the job cards.
- **Expected Result:** Company logos load cleanly or fall back to initials without failing `<img>` requests or emitting console 404 errors.
- **Actual Result:** Multiple `gstatic.com/faviconV2` requests (`eyebot.com`, `rentokilinitial.com`, `weir.com`, Oracle Cloud subdomains) return **HTTP 404**, emitting console errors (`Failed to load resource: the server responded with a status of 404 ()`) and leaving broken `<img>` elements (`naturalWidth === 0`).
- **Severity:** `LOW` | **Priority:** `P3`
- **User Impact:** Minor visual inconsistency on job cards and noisy console telemetry.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [04_jobs.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/04_jobs.png), [console_events.json](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/console_logs/console_events.json)

---

### BUG-009: Stray `</>` JSX Artifact in Hero Card and Typo `"global exposer"` in Feed Card
- **Module:** Landing Page UI Copy
- **Environment:** `https://preprod-5927.campuspe.com/`
- **Browser:** Google Chrome 158
- **Preconditions:** User on `/`.
- **Reproduction Steps:**
  1. Inspect the `"I'm Hiring"` hero card above the `"Join Waitlist"` button.
  2. Scroll to `CampusPe Opportunity Feed` and inspect the `"IIM Bangalore"` card description.
- **Expected Result:** Clean marketing copy with no raw JSX syntax or spelling mistakes.
- **Actual Result:**
  - Hero `"I'm Hiring"` card renders literal `</>` text below `"Simplify your hiring"`.
  - IIM Bangalore card text reads `"India's premier management institute with global exposer..."` (*"exposer"* instead of *"exposure"*).
- **Severity:** `LOW` | **Priority:** `P3`
- **User Impact:** Reduces visual polish and brand credibility.
- **Reproducibility:** 100%
- **Screenshot Evidence:** [01_landing_page.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/01_landing_page.png)

---

### BUG-010: Read-Only `GET /api/auth/me` Shares Rate-Limit Bucket and Returns HTTP 429 Under Normal Burst Browsing
- **Module:** Authentication API (`api-preprod.campuspe.com`)
- **Environment:** `https://api-preprod.campuspe.com/api/auth/me`
- **Browser:** Google Chrome 158
- **Preconditions:** Client IP recently triggered login rate-limiting or made rapid page navigations across `/`, `/jobs/`, and `/explore`.
- **Reproduction Steps:**
  1. Submit multiple auth requests or rapidly navigate across SPA pages (each page load fires `GET /api/auth/me`).
  2. Observe subsequent `GET /api/auth/me` responses.
- **Expected Result:** Read-only session check `GET /api/auth/me` should use a higher/separate read quota from login `POST` brute-force protection so normal page navigation is not throttled.
- **Actual Result:** `GET /api/auth/me` returned **HTTP 429** across subsequent page loads until the cooldown window expired.
- **Severity:** `LOW` | **Priority:** `P3`
- **User Impact:** Users navigating across pages shortly after a mistyped login attempt may experience failed session hydration.
- **Reproducibility:** Intermittent (occurs after auth rate-limit window triggers)
- **Screenshot Evidence:** [network_events.json](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/network_logs/network_events.json)
