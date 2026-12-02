# CampusPe QA Test Plan

- **Project:** CampusPe Software Testing Internship Assignment
- **Target:** `https://preprod-5927.campuspe.com/`
- **Plan Date:** 2026-12-02
- **Deadline:** 2026-12-02, 6:00 PM IST

---

## 1. Milestones & Execution Schedule

| Phase | Activity | Deliverables | Target Status |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Live Application Reconnaissance | `application_exploration.md`, `testing_scope.md`, screenshots | Completed |
| **Phase 2** | Test Strategy, Plan & Risk Assessment | `test_strategy.md`, `test_plan.md`, `risk_assessment.md` | In Progress |
| **Phase 3** | Test Case & Data Design | `test_scenarios.md`, `test_data.md`, `test_cases.csv`, `test_cases.xlsx` | Pending |
| **Phase 4 & 8** | Manual, Functional, Exploratory, Smoke, Usability & Auth Execution | `03_Manual_Test_Results/*` | Pending |
| **Phase 5** | Defect Triage & Bug Reporting | `04_Bug_Reports/*` | Pending |
| **Phase 6** | Playwright JS Automation Framework & Run | `05_Playwright_Automation/*` + HTML report | Pending |
| **Phase 7** | API Testing & Postman Collection | `06_API_Testing/*` | Pending |
| **Phase 9 & 10** | UI/UX, Responsive, Accessibility, Compatibility & Non-destructive Checks | `07_UI_UX_Findings/*` | Pending |
| **Phase 11–13** | Metrics Analysis, Final Report (MD/PDF/XLSX), Verification & Git Prep | `09_Final_Report/*`, `README.md`, `.gitignore` | Pending |

## 2. Features to Be Tested
1. **Landing Page (`/`):** Brand navigation, persona cards, Opportunity Feed tabs & carousel, AI Resume/JD widgets, app preview switcher, footer links, media loading.
2. **Authentication Modals (`/`):** Sign In form validation & error handling, password visibility toggle, Forgot Password modal, Sign Up role routing (`Candidate`, `College`, `Hiring`), Candidate Sign Up field validation.
3. **Live Job Search (`/jobs/`):** Initial feed load, Job Type filters, India/Worldwide toggle, Work Mode/Experience/Salary/Posted/Sort filters, Location & AI/keyword search, `Load more jobs`, Job Details modal + URL state (`?job=...`), WhatsApp Community modal.
4. **Explore & SEO Job Detail Pages (`/explore`, `/explore/internships`, `/explore/full-time-jobs`, `/job/*`):** Category navigation, counts consistency, external apply attribution, similar jobs links.
5. **Coming Soon Waitlist (`/coming-soon/college`, `/coming-soon/company`):** In-app routing, email validation, direct URL/refresh handling.
6. **Backend API (`api-preprod.campuspe.com`):** `/api/auth/me`, `/api/jobs/live`, `/api/jobs/live/track`.

## 3. Features Not Tested (with Justification)
- **Authenticated User Dashboard / Profile / Saved Applications / Resume Upload Submission:** Requires valid account credentials or OTP; marked `BLOCKED` to avoid unauthorized account creation or bypassing auth.
- **Actual Job Application Submission:** Prohibited by assignment rules.
- **Load / Stress / Vulnerability Scanning:** Prohibited by assignment rules.

## 4. Roles & Responsibilities
- **QA Engineer (Single-Owner Execution):** Reconnaissance, test architecture, manual & exploratory execution, defect evidence collection, Playwright POM automation, API verification, UI/UX/a11y audit, and release readiness reporting.

## 5. Deliverable Standards
- Unique test case IDs (`TC-001` .. `TC-0xx`).
- Strict truthful status accounting (`PASS`, `FAIL`, `BLOCKED`, `NOT TESTED`).
- Pass Rate formula: `PASS / (PASS + FAIL) × 100`.
- Zero hardcoded credentials, tokens, or OTPs anywhere in code or artifacts.
