# Exploratory Testing Report

- **Environment:** `https://preprod-5927.campuspe.com/`
- **Execution Date:** 2026-12-02
- **Methodology:** Time-boxed session-based exploratory testing across public workflows, DOM semantics, network traffic, and SPA routing edge cases.

## Session 1: Landing Page Interactive Widgets & Copy
- **Charter:** Verify whether landing page interactive showcases (`Opportunity Feed`, `TRY IT LIVE` JD Matchmaker, `App Interface Look`, Hero cards, and Footer) work as real controls or static mockups.
- **Findings:**
  1. **Static Opportunity Feed Tabs (`TC-005`):** Although styled as selectable tabs (`All`, `Colleges`, `Jobs`, `Internships`, `Freelance`, `Part-time`), inspecting the DOM revealed plain `<span>` elements (`_tab_1lvai_371`) with `cursor: auto`, `role="null"`, and no click handler—clicking any category leaves the feed unchanged.
  2. **`Find Candidates Now` Silent Scroll (`TC-006`):** Selecting the `Frontend Eng (React)` prompt template populates the JD textarea, but clicking `Find Candidates Now` scrolls back up the page (`y ≈ 2197`) without calling an API, opening a modal, or navigating to results.
  3. **Stray JSX Markup & Typo (`TC-009`):** Hero `"I'm Hiring"` card renders literal `</>` text below `"Simplify your hiring"`, and the IIM Bangalore card contains `"global exposer"`.
  4. **Footer Placeholder Links (`TC-008`):** 15 footer links point to `#` (including 2 `target="_blank"` social icons), and `Privacy Policy` points to `https://www.campuspe.com/privacy` (production) instead of a preprod route.

## Session 2: SPA Routing & Deep-Link Resilience
- **Charter:** Test direct navigation, URL sharing, and page refreshes on routes reached via client-side navigation.
- **Findings:**
  1. **Direct Load / Refresh 404 (`TC-037`):** Navigating via in-app `Join Waitlist` buttons loads `/coming-soon/college` and `/coming-soon/company` via `history.pushState`. However, directly opening or refreshing either URL returns **HTTP 404** from the web server (`ERR_HTTP_RESPONSE_CODE_FAILURE`), breaking shared links and browser reloads.
  2. **Raw Browser 404 (`TC-038`):** Unknown routes (e.g., `/nonexistent-qa-route-404`) fall through to Chrome's default error screen instead of a branded CampusPe 404 page.
  3. **Misrouted Employer Sign-Up (`TC-015`):** Choosing `I’m Hiring` inside the `Sign Up` modal redirects to `/coming-soon/college` (*"CampusPe for College"*) rather than `/coming-soon/company`.

## Session 3: Live Job Feed Data & Rate Limiting
- **Charter:** Inspect `/jobs/` feed data accuracy, third-party assets, and `/api/auth/*` rate limiting.
- **Findings:**
  1. **Geo Filter Leak (`TC-025`):** With `India` filter selected (`country=india`), the first 20 listings include `"Lakebase Sales Specialist, Nordics"` and `"Field Support Specialist - San Antonio Metro Area"`.
  2. **Third-Party Favicon 404s (`TC-033`):** `gstatic.com/faviconV2` returns HTTP 404 for domains such as `eyebot.com`, `rentokilinitial.com`, `weir.com`, and Oracle Cloud career subdomains, generating console errors and broken `<img>` elements (`naturalWidth === 0`).
  3. **Shared Auth Rate-Limiting Observation (`TC-012` / `TC-019`):** Triggering auth rate limiting (`HTTP 429` `"Too many tries in a short time"`) also caused subsequent `GET /api/auth/me` page-load checks from the same IP to receive `HTTP 429` temporarily.
