# CampusPe Pre-Production Application Exploration

- **Environment:** `https://preprod-5927.campuspe.com/`
- **API Backend Observed:** `https://api-preprod.campuspe.com/`
- **Exploration Date:** 2026-12-02
- **Browser Used:** Google Chrome 158 (via CDP `http://127.0.0.1:9222`) & Playwright
- **Authentication State:** Unauthenticated guest session (`GET /api/auth/me` → `{"data":{"user":null}}`)

---

## 1. Application Architecture Overview

CampusPe is a React single-page application (SPA) integrated with Sentry client monitoring (`sentry.javascript.react/11.7.0`) and server-rendered/static SEO explore pages (`/explore`, `/explore/*`, `/job/*`), backed by a REST API hosted at `https://api-preprod.campuspe.com`.

---

## 2. Discovered Application Module Inventory

### Module 1: Landing Page & Marketing Hub
- **URL / Route:** `/` (`https://preprod-5927.campuspe.com/`)
- **Purpose:** Present CampusPe's value proposition for Students/Candidates, Colleges, and Employers, showcase AI Resume Match / Candidate Matchmaker previews, Opportunity Feed, Mobile App Showcase, and entry points to Jobs and Auth.
- **Accessible Functionality:**
  - Top navigation bar (`CampusPe home`, `Colleges`, `Employers`, `Jobs`, `Sign In`, `Sign Up`, responsive `Open menu` on mobile).
  - Hero persona cards:
    - **College** (*Coming Soon*) → `Join Waitlist` (client-side navigates to `/coming-soon/college`).
    - **I'm Looking for a Job** (*Available Now*) → `Explore Jobs` (navigates to `/jobs`).
    - **I'm Hiring** (*Coming Soon*) → `Join Waitlist` (client-side navigates to `/coming-soon/company`).
  - Interactive **CampusPe Opportunity Feed** filter tabs (`All`, `Colleges`, `Jobs`, `Internships`, `Freelance`, `Part-time`) and carousel slide controls (`Go to slide 1..3`).
  - **TRY IT LIVE (v2.4 AI Engine)** interactive toggle (`Show upload resume` / `Show find candidates`), resume dropzone CTA (`Upload resume ↑`), and JD prompt box (`textarea[aria-label="Job description"]`, role template buttons, `Find Candidates Now`, `Upload JD`).
  - App interface screenshot switcher (`Show app screen 1..5`).
  - Footer navigation across `For Students`, `For Colleges`, `For Employers`, `Company`, and `Legal & Policies`.
- **Required Permissions:** Public (unauthenticated).
- **Important Input Fields:**
  - `textarea[aria-label="Job description"]` (optional; no `required` attribute).
- **Expected User Behaviour:** Smooth scrolling to `#colleges` / `#employers` / `#jobs`, tab switching in opportunity feed, routing to `/jobs` and `/coming-soon/*`, and opening Sign In / Sign Up modals.
- **Dependencies:** `GET /api/auth/me`, Sentry telemetry, static assets under `/assets/*`.
- **Access Limitations / Observed Issues:**
  - Multiple footer links (`Part-time & Gig`, `Application Tracker`, `Admissions`, `Fee Collection`, `Placements`, `About Us`, `Blogs`, `Careers`, `Refund & Cancellation Policy`, `Cookie Policy`, `Grievance Redressal`, `Job & Internship Disclaimer`, `View all policies →`, and 2 social icons) use placeholder `href="#"`.
  - `Privacy Policy` points to production (`https://www.campuspe.com/privacy`).
  - Stray literal `</>` text appears in the Hero `"I'm Hiring"` card.
  - Copy typo `"global exposer"` in the IIM Bangalore Opportunity Feed card.

### Module 2: Authentication & Role Selection Modals
- **URL / Route:** Modal overlays on `/` (`.au-backdrop`, `[role="dialog"]`). Note: Direct routes `/login`, `/signup`, `/register` return HTTP 404.
- **Purpose:** Authenticate existing users, allow role-based onboarding selection, and initiate password reset.
- **Accessible Functionality:**
  - **Sign In Modal (`Welcome Back !`):**
    - `Continue with Google` OAuth button.
    - Email (`input[type="email"]`, label `Email Address`, placeholder `you@example.com`).
    - Password (`input[type="password"]`, label `Password`, placeholder `Enter your password`) + `Show password` toggle.
    - `Remember me` checkbox.
    - `Forgot password?` → opens **Reset Password** modal (`Email Address`, `Send Code`, `Sign in`).
    - `Sign In` submit button (initially disabled until inputs satisfy client-side state).
    - `Create account` → transitions to Sign Up role selection.
  - **Sign Up Role Modal (`Welcome to CampusPe`):**
    - `Candidate` → opens **Create Account** modal (`Name`, `Mobile +91`, `Email`, `Password` [8–64 chars], `Show password`, Terms & Privacy checkbox, `Create Account` submit [initially disabled], `Continue with Google`, `Sign in`).
    - `I Represent a College` → client-side routes to `/coming-soon/college`.
    - `I’m Hiring` → **Observed Issue:** client-side routes to `/coming-soon/college` ("CampusPe for College") instead of `/coming-soon/company`.
- **Required Permissions:** Public to open; valid credentials / OTP / Google OAuth required to establish session.
- **Access Limitations:** No pre-seeded test credentials or OTP access available in this environment unless provided by the user; authenticated session flows cannot be completed without valid test credentials.

### Module 3: Live Job Search & Feed
- **URL / Route:** `/jobs/` (`https://preprod-5927.campuspe.com/jobs/`)
- **Purpose:** Real-time aggregated job search across 4,302+ listings with filtering, search, job detail inspection, resume matching CTA, and WhatsApp alert signup.
- **Accessible Functionality:**
  - Job Type filter pills: `All Types`, `Full-Time`, `Part-Time`, `Internship`, `Freelance`, `Gig/Flexible`.
  - Geography filter pills: `India`, `Worldwide`.
  - Dropdown/secondary filters: `Work Mode`, `Experience`, `Sort By`, `Salary`, `Posted`.
  - Search bar: `Location` input, `Ask CampusPe anything...` query input, `Search by voice` button, `Search` submit button (disabled when empty).
  - Job cards (~20 per page) with `View Details` (updates URL query `?job=<encoded_id>` and opens job detail dialog with `Share job`, `Close`, `Auto Apply with CampusPe`), `Apply` / `Auto Apply`, and `Load more jobs`.
  - `CampusPe Alerts` (`Join Community →`) and WhatsApp modal (`Enter your 10-digit WhatsApp number`, `Join WhatsApp Community →`, `Maybe later, continue searching jobs`).
  - Sidebar `Upload Resume` CTA (`Jobs` / `Colleges [Soon]` switcher).
- **Required Permissions:** Public browsing/filtering/searching; `Auto Apply` / `Upload Resume` requires candidate authentication or external redirection.
- **Dependencies:** `GET /api/jobs/live?country=india&sort=recommended&limit=20&offset=0`, `POST /api/jobs/live/track`, `GET /api/auth/me`, external favicon services (`google.com/s2/favicons`, `t2.gstatic.com/faviconV2`).
- **Observed Issues during Reconnaissance:**
  - HTTP 404 console error from `https://t2.gstatic.com/faviconV2?...url=http://eyebot.com&size=128`.
  - 9 company favicon `<img>` elements from `google.com/s2/favicons` had `naturalWidth === 0` at initial load.
  - Non-India roles (`Lakebase Sales Specialist, Nordics`, `Field Support Specialist - San Antonio Metro Area`) appear under the `India` filter.

### Module 4: SEO Explore Directory & Category Pages
- **URL / Routes:**
  - `/explore` (`Explore jobs in India` — 4,016 openings grouped by job type, 16 cities, and 27 fields)
  - `/explore/internships` (`Internships in India` — 46 openings)
  - `/explore/full-time-jobs` (`Full-time jobs` — 3,911 openings)
  - Additional category/city/field links under `/explore/*`.
- **Purpose:** Fast-loading directory pages indexing job openings by type, city, and field for organic discovery.
- **Accessible Functionality:** Breadcrumb navigation (`CampusPe` → `Jobs` → `Explore`), clickable job rows linking to `/job/<encoded_id>/<slug>`, and `Related searches` links.
- **Required Permissions:** Public.

### Module 5: Individual Job Detail SEO Page
- **URL / Route:** `/job/<encoded_id>/<slug>` (e.g., `/job/.../intern-at-comcast`)
- **Purpose:** Dedicated detail page for an indexed job posting with employer source attribution, `Apply on <Company>'s site`, `Check your resume match on CampusPe`, similar jobs, and browse links.
- **Required Permissions:** Public.

### Module 6: Coming Soon Waitlist Pages (College & Company)
- **URL / Routes:** `/coming-soon/college`, `/coming-soon/company`
- **Purpose:** Collect email waitlist signups for upcoming College and Employer portals (`Email address` required input + `Notify Me` submit).
- **Observed Issues:**
  - Client-side navigation from `/` works, **but direct URL access or browser refresh returns HTTP 404** (`ERR_HTTP_RESPONSE_CODE_FAILURE`), indicating missing SPA rewrite rules for `/coming-soon/*`.

### Module 7: Protected / Unimplemented Routes
- **URL / Routes Probed:** `/login`, `/signup`, `/register`, `/dashboard`, `/profile`, `/nonexistent-qa-route-404`
- **Observed Behaviour:** All return server-level **HTTP 404** (Chrome default `This preprod-5927.campuspe.com page can't be found`) with no custom branded 404 page or SPA fallback.

---

## 3. Console, Network & Asset Findings Summary

| Finding | Page / Route | Type | Details |
| :--- | :--- | :--- | :--- |
| HTTP 404 on favicon fetch | `/jobs/` | Console Error & HTTP 404 | `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://eyebot.com&size=128` |
| 9 images with `naturalWidth === 0` | `/jobs/` | Asset Loading | `google.com/s2/favicons?domain=...` for `rubrik.com`, `weworkremotely.com`, `gitlab.com`, `pwc.com`, `mongodb.com`, `neo4j.com`, `quince.com`, `freelancer.com`, `clarivate.com` |
| HTTP 404 on direct load / refresh | `/coming-soon/college`, `/coming-soon/company` | Routing / Server Config | Works via client-side pushState, fails with HTTP 404 on direct GET / page refresh |
| Placeholder `href="#"` links | `/` (Footer) | Broken / Incomplete Links | 13 footer links + 2 social icon links point to `#` |
| Cross-environment Privacy link | `/` (Footer) | Environment Config | `Privacy Policy` points to `https://www.campuspe.com/privacy` (production) |
