# Functional Testing Report

- **Environment:** `https://preprod-5927.campuspe.com/`
- **Execution Date:** 2026-12-02
- **Total Cases Executed:** 34 (`24 PASS`, `10 FAIL`, `4 BLOCKED`, `0 NOT TESTED`)
- **Pass Rate:** `24 / (24 + 10) × 100 = 70.59%`

## Module-by-Module Functional Breakdown

| Module | Total | PASS | FAIL | BLOCKED | Key Findings |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Landing Page (`/`)** | 9 | 4 | 5 | 0 | Scroll images, header nav, and app preview switcher passed. Failed: stray `</>` in Hiring card (`TC-004`/`TC-009`), typo `"global exposer"` (`TC-009`), static non-interactive Opportunity Feed pills (`TC-005`), silent `Find Candidates Now` button (`TC-006`), 15 `href="#"` footer links + prod Privacy link (`TC-008`). |
| **Authentication & Registration** | 13 | 9 | 1 | 3 | Sign In validation, password toggle, Reset Password validation, Candidate Sign Up field/length/terms validation, and `/api/auth/me` passed. Failed: `I’m Hiring` routes to `/coming-soon/college` (`TC-015`). Blocked: `TC-020`..`TC-022` (no test credentials/OTP). |
| **Live Job Search (`/jobs/`)** | 11 | 8 | 2 | 1 | Feed load, Job Type pills, keyword/location search, edge-case queries, Work Mode (`Remote`) & Sort By (`Newest`), pagination (`Load more jobs`), Job Details modal, and `Auto Apply` auth gate passed. Failed: non-India jobs under `India` filter (`TC-025`), HTTP 404 favicon console errors + broken `<img>` elements (`TC-033`). Blocked: `TC-032` (WhatsApp modal did not auto-open within 800ms in fresh context). |
| **Explore & SEO Job Detail** | 2 | 2 | 0 | 0 | `/explore`, `/explore/internships`, `/explore/full-time-jobs`, and `/job/<id>/<slug>` passed. |
| **Coming Soon & Routing** | 3 | 1 | 2 | 0 | Waitlist HTML5 email validation passed (`TC-036`). Failed: direct GET / reload on `/coming-soon/college` & `/coming-soon/company` returns server HTTP 404 (`TC-037`); unknown routes show raw Chrome 404 page (`TC-038`). |

Full test-by-test evidence is recorded in [manual_execution.xlsx](file:///d:/CampusPe/CampusPe_QA_Assignment/03_Manual_Test_Results/manual_execution.xlsx) and [test_cases.csv](file:///d:/CampusPe/CampusPe_QA_Assignment/02_Test_Cases/test_cases.csv).
