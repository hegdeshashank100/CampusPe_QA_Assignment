# CampusPe Pre-Production Testing Scope

## 1. Environment Under Test
- **Web Application:** `https://preprod-5927.campuspe.com/`
- **API Base URL:** `https://api-preprod.campuspe.com/`

## 2. In-Scope Functionality
| Area | Modules / Features Covered | Testing Types |
| :--- | :--- | :--- |
| **Landing & Marketing Hub (`/`)** | Header navigation, hero persona cards, Opportunity Feed filter tabs & carousel, AI Resume/JD interactive section, app screen switcher, footer links, asset integrity | Smoke, Functional, UI/UX, Responsive, Accessibility |
| **Authentication & Onboarding Modals** | `Sign In` modal validation & invalid login handling, `Show password`, `Forgot password?` (`Reset Password`), `Sign Up` role selection, `Candidate` registration form validation (without creating real/spam user accounts) | Functional, Negative, Boundary, Auth/Security |
| **Live Job Search (`/jobs/`)** | Job feed loading, job type pills, India/Worldwide toggle, Work Mode / Experience / Salary / Posted / Sort By filters, Location & keyword search, `Load more jobs` pagination, Job Details dialog (`?job=...`), WhatsApp alert modal validation (negative/boundary) | Smoke, Functional, Integration, Exploratory, UI/UX |
| **Explore Directory (`/explore`, `/explore/*`)** | Category counts, city/field directory links, `/explore/internships`, `/explore/full-time-jobs`, navigation to `/job/<id>/<slug>` | Functional, Integration, Navigation |
| **Job Detail SEO Page (`/job/<id>/<slug>`)** | Metadata display, external apply link inspection (without submitting applications), `Check your resume match` CTA, similar jobs links | Functional, UI/UX |
| **Coming Soon Pages (`/coming-soon/college`, `/coming-soon/company`)** | Client-side routing, email field validation, direct-URL/refresh behaviour | Functional, Negative, Regression |
| **Public & Authorized APIs** | `GET /api/auth/me`, `GET /api/jobs/live` (filters, pagination, boundaries, invalid params), `POST /api/jobs/live/track`, unauthenticated access behaviour | API Functional, Negative, Auth/Authorization, Contract |
| **Non-Destructive Quality Checks** | Response security headers, cookie flags, console/network errors, page load timings, WCAG basics, multi-viewport responsiveness | Non-destructive Security, Performance, Accessibility, Compatibility |

## 3. Out-of-Scope & Restricted Functionality
| Area | Reason Out of Scope / Limitation |
| :--- | :--- |
| **Production Environment (`www.campuspe.com`)** | Strictly prohibited by assignment rules; testing is isolated to pre-production. |
| **Submitting Actual Job Applications** | Explicitly prohibited by rule 5 ("Never submit actual job applications"). |
| **Authenticated Candidate Dashboard, Profile, Saved Jobs, Resume Upload Persistence** | **BLOCKED** — No authorized test account credentials or OTPs have been provided. (Cannot bypass auth or register unauthorized accounts.) |
| **Google OAuth Login Completion** | **BLOCKED** — Requires interactive real Google account authorization. |
| **College & Employer Portal Workflows** | Marked *Coming Soon* in pre-production; only waitlist email UI exists. |
| **Destructive / Intrusive Testing** | High-volume load testing, vulnerability scanning/exploitation, privilege escalation, and account enumeration are strictly prohibited. |
| **Chrome Extension Testing** | Not applicable / no authorized CampusPe Chrome extension supplied. |
