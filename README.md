# CampusPe QA Engineering Assignment

Independent Quality Assurance evaluation of **CampusPe (Pre-Production)** (`https://preprod-5927.campuspe.com/`) covering test planning, manual/exploratory/auth execution, defect reporting, Playwright JavaScript automation, API testing, UI/UX, responsive, and accessibility audits.

## Technology Stack
- **Automation:** Playwright Test (`@playwright/test ^1.52.0`), JavaScript (Page Object Model)
- **API Testing:** Playwright `APIRequestContext` + Postman Collection v2.1
- **Browsers:** Google Chrome 158 (CDP) & Playwright Chromium 159
- **Reporting & Data:** Markdown, Excel (`.xlsx` via `openpyxl`), PDF (via `reportlab`), Playwright HTML Report

## Testing Scope
- **In Scope:** Landing Page (`/`), Sign In / Sign Up / Reset Password validation, Live Job Search (`/jobs/`), Explore Directory (`/explore`, `/explore/*`), SEO Job Pages (`/job/*`), Coming Soon Waitlists (`/coming-soon/*`), Public APIs (`GET /api/auth/me`, `GET /api/jobs/live`, `POST /api/jobs/live/track`), Multi-viewport responsiveness, Accessibility basics, and non-destructive Security/Performance checks.
- **Out of Scope / Blocked:** Production environment, actual job application submissions, destructive/load testing, and post-login candidate dashboard flows (blocked without authorized credentials/OTP).

## Folder Structure
```text
CampusPe_QA_Assignment/
├── AGENTS.md
├── README.md
├── .gitignore
├── 01_Test_Plan/            # Exploration, scope, strategy, plan, risk assessment
├── 02_Test_Cases/           # 38 test cases (XLSX, CSV), scenarios, synthetic data
├── 03_Manual_Test_Results/  # Manual execution workbook + smoke/functional/exploratory/regression/usability reports
├── 04_Bug_Reports/          # 10 confirmed bugs (XLSX, MD, evidence index)
├── 05_Playwright_Automation/# POM framework, 10 automated specs, HTML/JSON reports, failure screenshots & traces
├── 06_API_Testing/          # API plan, XLSX, execution report, Postman collection & env template
├── 07_UI_UX_Findings/       # UI/UX, 5-viewport responsive, accessibility, compatibility reports
├── 08_Evidence/             # Screenshots, console logs, network logs, recordings note
└── 09_Final_Report/         # Final QA report (MD & PDF), execution summary XLSX, release recommendations
```

## Setup & Execution Commands

```powershell
cd CampusPe_QA_Assignment/05_Playwright_Automation
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report reports/html-report
```

## Key Report Locations
- **Final QA Report (PDF):** `09_Final_Report/final_qa_report.pdf`
- **Final QA Report (MD):** `09_Final_Report/final_qa_report.md`
- **Execution Summary (Excel):** `09_Final_Report/test_execution_summary.xlsx`
- **Confirmed Bugs:** `04_Bug_Reports/confirmed_bugs.md` & `04_Bug_Reports/bug_report.xlsx`
- **Playwright HTML Report:** `05_Playwright_Automation/reports/html-report/index.html`
- **Postman Collection:** `06_API_Testing/postman_collection.json`

## Key Results Snapshot
- **Manual & Auth Execution:** `38` planned (`24 PASS`, `10 FAIL`, `4 BLOCKED`, `0 NOT TESTED`) → **`70.59%` Pass Rate** (`24 / (24 + 10) × 100`)
- **Playwright Automation:** `10` tests (`8 Passed`, `2 Failed` catching `BUG-001` & `BUG-002`, `0 Skipped`, `84.07s`)
- **Confirmed Defects:** `10` (`2 HIGH`, `5 MEDIUM`, `3 LOW`)

## Known Limitations
- Authenticated candidate workflows (`TC-020`–`TC-022`) are `BLOCKED` without authorized pre-production credentials/OTP.
- Direct headless HTTP calls to `/api/jobs/live*` (`API-03`–`API-10`) are `BLOCKED` by `HTTP 403` automated-access protection (`API-03`–`API-06` verified `200 OK` inside browser sessions).
- Cross-browser execution covered Chrome 158 and Chromium 159; Firefox and WebKit were not installed locally.
