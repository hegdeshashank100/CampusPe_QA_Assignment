# CampusPe Test Scenarios Overview

This document outlines the high-level test scenarios mapped to the modules discovered during Phase 1 reconnaissance of `https://preprod-5927.campuspe.com/`.

## 1. Landing Page & Marketing Hub (`/`)
- **TS-01:** Landing page smoke load, HTTP 200, console/network cleanliness, and image rendering after scroll.
- **TS-02:** Header navigation (`CampusPe home`, `Colleges`, `Employers`, `Jobs`, `Sign In`, `Sign Up`) and Hero persona CTAs (`Join Waitlist`, `Explore Jobs`).
- **TS-03:** Opportunity Feed category filter tabs (`All`, `Colleges`, `Jobs`, `Internships`, `Freelance`, `Part-time`) and carousel controls.
- **TS-04:** Interactive AI Engine section (`Show upload resume`, `Show find candidates`, JD textarea + role templates + `Find Candidates Now`).
- **TS-05:** App interface preview switcher (`Show app screen 1..5`), footer navigation integrity (`href="#"`, cross-env links), and copy/HTML artifact check.

## 2. Authentication, Registration & Password Reset (`/` Modals & `/api/auth/*`)
- **TS-06:** Sign In modal opening, field labels, `Show password` toggle, and initial disabled submit state.
- **TS-07:** Sign In negative validation (malformed email, empty password, invalid non-existent synthetic credentials).
- **TS-08:** Forgot Password (`Reset Password`) modal navigation, email validation, and `Send Code` button enablement.
- **TS-09:** Sign Up role selection (`Candidate`, `I Represent a College`, `I’m Hiring`) destination accuracy.
- **TS-10:** Candidate Sign Up (`Create Account`) form validation (name, 10-digit mobile, email, 8–64 char password, terms checkbox).
- **TS-11:** Session check (`GET /api/auth/me` unauthenticated state) and authenticated dashboard/logout flows (blocked without valid credentials).

## 3. Live Job Search (`/jobs/`)
- **TS-12:** Initial job feed load, listing count banner, and `GET /api/jobs/live` integration.
- **TS-13:** Job Type filters (`All Types`, `Full-Time`, `Internship`, `Freelance`, `Part-Time`, `Gig/Flexible`) and secondary filters (`Work Mode`, `Experience`, `Sort By`, `Salary`, `Posted`).
- **TS-14:** Geography toggle (`India` vs `Worldwide`) and geographic relevance of returned listings.
- **TS-15:** Keyword (`Ask CampusPe anything...`) & `Location` search, plus `Load more jobs` pagination.
- **TS-16:** Job card `View Details` modal, URL query parameter sync (`?job=...`), `Share job`, `Close`, and auth gating on `Auto Apply`.
- **TS-17:** WhatsApp Community alert modal negative phone validation and dismissal (`Maybe later, continue searching jobs`).
- **TS-18:** Third-party company favicon loading and console 404 observation.

## 4. Explore Directory & SEO Job Pages (`/explore`, `/explore/*`, `/job/*`)
- **TS-19:** `/explore` category hub load, link navigation to `/explore/internships` and `/explore/full-time-jobs`, and count consistency.
- **TS-20:** Individual `/job/<id>/<slug>` detail page rendering, employer source attribution, external apply link check (no submission), and similar jobs navigation.

## 5. Coming Soon & Error Routing (`/coming-soon/*`, unknown routes)
- **TS-21:** Client-side navigation to `/coming-soon/college` and `/coming-soon/company` and waitlist email validation.
- **TS-22:** Direct URL load / browser refresh on `/coming-soon/college`, `/coming-soon/company`, `/login`, `/dashboard`, and invalid routes.
