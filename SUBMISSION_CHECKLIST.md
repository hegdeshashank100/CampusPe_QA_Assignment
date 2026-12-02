# CampusPe QA Assignment – Submission Checklist

- **Target Environment:** `https://preprod-5927.campuspe.com/` (`https://api-preprod.campuspe.com/`)
- **Submission Archive:** `CampusPe_QA_Assignment_Submission.zip`
- **Audit Date:** 2026-12-02
- **Total Verified Files in Submission:** 117

## 1. Mandatory Deliverable Audit

| Deliverable Area | Status | Verified Artifacts |
| :--- | :---: | :--- |
| **Test Plan & Strategy** | Included | `01_Test_Plan/application_exploration.md`, `testing_scope.md`, `test_strategy.md`, `test_plan.md`, `risk_assessment.md` |
| **Test Cases (Excel & CSV)** | Included | `02_Test_Cases/test_cases.xlsx` (38 cases), `test_cases.csv`, `test_scenarios.md`, `test_data.md` |
| **Manual Execution Results** | Included | `03_Manual_Test_Results/manual_execution.xlsx` (`24 PASS`, `10 FAIL`, `4 BLOCKED`, `0 NOT TESTED` — `70.59%`), plus 5 MD reports |
| **Bug Reports & Evidence** | Included | `04_Bug_Reports/bug_report.xlsx` (`10` bugs), `confirmed_bugs.md`, `bug_evidence_index.md`, `08_Evidence/screenshots/` (`27` PNGs), `console_logs/`, `network_logs/` |
| **Playwright Source & Config** | Included | `05_Playwright_Automation/package.json`, `playwright.config.js`, `README.md`, `.env.example`, `pages/`, `tests/`, `fixtures/`, `utils/`, `test-data/` (`node_modules` excluded) |
| **Playwright HTML Report & Traces** | Included | `05_Playwright_Automation/reports/html-report/index.html`, `reports/results.json`, `screenshots/`, `traces/` (`8 passed, 2 failed` catching `BUG-001` & `BUG-002`) |
| **API Testing & Postman** | Included | `06_API_Testing/api_test_plan.md`, `api_test_cases.xlsx`, `api_execution_report.md`, `postman_collection.json`, `environment_template.json` |
| **UI/UX, Responsive, A11y & Compatibility** | Included | `07_UI_UX_Findings/ui_ux_report.md`, `responsive_testing.md` (5 viewports), `accessibility_report.md`, `compatibility_report.md` |
| **Final QA Report (PDF & MD) & Summary** | Included | `09_Final_Report/final_qa_report.pdf`, `final_qa_report.md`, `test_execution_summary.xlsx`, `release_recommendations.md` |
| **Project Docs** | Included | `README.md`, `AGENTS.md`, `.gitignore`, `SUBMISSION_CHECKLIST.md` |

## 2. Integrity, Security & Honesty Audit
- **Excel Workbooks:** All 5 `.xlsx` files opened and verified via `openpyxl` (`test_cases.xlsx`, `manual_execution.xlsx`, `bug_report.xlsx`, `api_test_cases.xlsx`, `test_execution_summary.xlsx`).
- **PDF Verification:** `09_Final_Report/final_qa_report.pdf` verified valid `%PDF-1.4` header (`8,054` bytes).
- **JSON Verification:** `postman_collection.json`, `environment_template.json`, and `results.json` validated as well-formed JSON.
- **Secrets & Privacy Check:** Automated regex scan confirmed zero `.env` files, real passwords, OTPs, bearer tokens, or real user PII (`SECRET SCAN HITS: []`).
- **Exclusions:** `.git/`, `node_modules/`, `05_Playwright_Automation/test-results/`, `__pycache__/`, and OS/cache artifacts excluded; `08_Evidence/` and Playwright `reports/`, `screenshots/`, `traces/` explicitly included despite `.gitignore`.
- **Honest Blocked Coverage Disclosure:**
  - `TC-020`, `TC-021`, `TC-022`: `BLOCKED` (no authorized pre-production credentials/OTP provided).
  - `TC-032`: `BLOCKED` (WhatsApp modal did not auto-open in fresh isolated context within check window).
  - `API-03`–`API-10` (Direct HTTP Client): `BLOCKED` by `HTTP 403` anti-scraping protection (`API-03`–`API-06` verified `HTTP 200` inside live browser sessions).
  - Firefox & WebKit compatibility: `NOT TESTED` (only Chrome 158 and Chromium 159 executed locally).

## 3. File Count by Folder

| Folder | File Count |
| :--- | :---: |
| `(root)` | 4 |
| `01_Test_Plan` | 5 |
| `02_Test_Cases` | 4 |
| `03_Manual_Test_Results` | 6 |
| `04_Bug_Reports` | 3 |
| `05_Playwright_Automation` | 52 |
| `06_API_Testing` | 5 |
| `07_UI_UX_Findings` | 4 |
| `08_Evidence` | 30 |
| `09_Final_Report` | 4 |

## 4. Complete Verified File List

- `.gitignore`
- `01_Test_Plan/application_exploration.md`
- `01_Test_Plan/risk_assessment.md`
- `01_Test_Plan/test_plan.md`
- `01_Test_Plan/test_strategy.md`
- `01_Test_Plan/testing_scope.md`
- `02_Test_Cases/test_cases.csv`
- `02_Test_Cases/test_cases.xlsx`
- `02_Test_Cases/test_data.md`
- `02_Test_Cases/test_scenarios.md`
- `03_Manual_Test_Results/exploratory_testing.md`
- `03_Manual_Test_Results/functional_testing.md`
- `03_Manual_Test_Results/manual_execution.xlsx`
- `03_Manual_Test_Results/regression_testing.md`
- `03_Manual_Test_Results/smoke_testing.md`
- `03_Manual_Test_Results/usability_testing.md`
- `04_Bug_Reports/bug_evidence_index.md`
- `04_Bug_Reports/bug_report.xlsx`
- `04_Bug_Reports/confirmed_bugs.md`
- `05_Playwright_Automation/.env.example`
- `05_Playwright_Automation/README.md`
- `05_Playwright_Automation/debug.log`
- `05_Playwright_Automation/fixtures/baseFixture.js`
- `05_Playwright_Automation/package-lock.json`
- `05_Playwright_Automation/package.json`
- `05_Playwright_Automation/pages/AuthModalPage.js`
- `05_Playwright_Automation/pages/ExplorePage.js`
- `05_Playwright_Automation/pages/JobsPage.js`
- `05_Playwright_Automation/pages/LandingPage.js`
- `05_Playwright_Automation/playwright.config.js`
- `05_Playwright_Automation/reports/html-report/data/063f762f3c922cdbc32e823a9a70ca21fb7de98d.md`
- `05_Playwright_Automation/reports/html-report/data/0ef81aa48bc75b9a723ac8b979226828d5d72c96.zip`
- `05_Playwright_Automation/reports/html-report/data/442f5c01de632b68b7485918a6d34e1f8558e52a.png`
- `05_Playwright_Automation/reports/html-report/data/78485ad26ab49de2007fe98b0854715a58aaf5b6.png`
- `05_Playwright_Automation/reports/html-report/data/a6b0171e42936e4c495c510d5e17fe8b2ae3af68.md`
- `05_Playwright_Automation/reports/html-report/data/e7e0a4166b253356be5acce056c848fe4fc2b214.png`
- `05_Playwright_Automation/reports/html-report/data/f96ed8096ed13affb17d749c316afa08180b93cb.zip`
- `05_Playwright_Automation/reports/html-report/index.html`
- `05_Playwright_Automation/reports/html-report/trace/assets/codeMirrorModule-DNqxPF-E.js`
- `05_Playwright_Automation/reports/html-report/trace/assets/defaultSettingsView-BQT9Z6FV.js`
- `05_Playwright_Automation/reports/html-report/trace/assets/rolldown-runtime-QTnfLwEv.js`
- `05_Playwright_Automation/reports/html-report/trace/assets/urlMatch-Cgl6axSs.js`
- `05_Playwright_Automation/reports/html-report/trace/codeMirrorModule.-QdMvsKi.css`
- `05_Playwright_Automation/reports/html-report/trace/codicon.DCmgc-ay.ttf`
- `05_Playwright_Automation/reports/html-report/trace/defaultSettingsView.C8BeHuxd.css`
- `05_Playwright_Automation/reports/html-report/trace/index.B_TqY17P.css`
- `05_Playwright_Automation/reports/html-report/trace/index.DamrDeOs.js`
- `05_Playwright_Automation/reports/html-report/trace/index.html`
- `05_Playwright_Automation/reports/html-report/trace/manifest.webmanifest`
- `05_Playwright_Automation/reports/html-report/trace/playwright-logo.svg`
- `05_Playwright_Automation/reports/html-report/trace/snapshot.-ChLTbql.js`
- `05_Playwright_Automation/reports/html-report/trace/snapshot.html`
- `05_Playwright_Automation/reports/html-report/trace/sw.bundle.js`
- `05_Playwright_Automation/reports/html-report/trace/uiMode.CyMfwkXJ.css`
- `05_Playwright_Automation/reports/html-report/trace/uiMode.DuLwZHRf.js`
- `05_Playwright_Automation/reports/html-report/trace/uiMode.html`
- `05_Playwright_Automation/reports/html-report/trace/xtermModule.kHJ-D0s7.css`
- `05_Playwright_Automation/reports/results.json`
- `05_Playwright_Automation/screenshots/failure_1_02-auth-Authentication-Reg-602d3-ou.png`
- `05_Playwright_Automation/screenshots/failure_2_02-auth-Authentication-Reg-602d3-ou.png`
- `05_Playwright_Automation/screenshots/failure_3_05-routing-SPA-Direct-Rout-38641-ur.png`
- `05_Playwright_Automation/screenshots/failure_4_05-routing-SPA-Direct-Rout-38641-ur.png`
- `05_Playwright_Automation/test-data/syntheticData.js`
- `05_Playwright_Automation/tests/01-landing.spec.js`
- `05_Playwright_Automation/tests/02-auth.spec.js`
- `05_Playwright_Automation/tests/03-jobs.spec.js`
- `05_Playwright_Automation/tests/04-explore.spec.js`
- `05_Playwright_Automation/tests/05-routing.spec.js`
- `05_Playwright_Automation/traces/trace_1_02-auth-Authentication-Reg-602d3-ou.zip`
- `05_Playwright_Automation/traces/trace_2_05-routing-SPA-Direct-Rout-38641-ur.zip`
- `05_Playwright_Automation/utils/helpers.js`
- `06_API_Testing/api_execution_report.md`
- `06_API_Testing/api_test_cases.xlsx`
- `06_API_Testing/api_test_plan.md`
- `06_API_Testing/environment_template.json`
- `06_API_Testing/postman_collection.json`
- `07_UI_UX_Findings/accessibility_report.md`
- `07_UI_UX_Findings/compatibility_report.md`
- `07_UI_UX_Findings/responsive_testing.md`
- `07_UI_UX_Findings/ui_ux_report.md`
- `08_Evidence/console_logs/console_events.json`
- `08_Evidence/network_logs/network_events.json`
- `08_Evidence/recordings/README.md`
- `08_Evidence/screenshots/01_landing_page.png`
- `08_Evidence/screenshots/02_signin.png`
- `08_Evidence/screenshots/03_signup.png`
- `08_Evidence/screenshots/04_jobs.png`
- `08_Evidence/screenshots/05_internships.png`
- `08_Evidence/screenshots/06_full_time_jobs.png`
- `08_Evidence/screenshots/07_coming_soon_college.png`
- `08_Evidence/screenshots/08_coming_soon_company.png`
- `08_Evidence/screenshots/09_404_check.png`
- `08_Evidence/screenshots/10_job_details.png`
- `08_Evidence/screenshots/11_signup_candidate.png`
- `08_Evidence/screenshots/11_signup_hiring.png`
- `08_Evidence/screenshots/11_signup_i_represent_a_college.png`
- `08_Evidence/screenshots/12_forgot_password.png`
- `08_Evidence/screenshots/13_join_waitlist.png`
- `08_Evidence/screenshots/14_explore_hub.png`
- `08_Evidence/screenshots/15_job_slug_page.png`
- `08_Evidence/screenshots/16_signup_hiring_dest.png`
- `08_Evidence/screenshots/17_signin_invalid_error.png`
- `08_Evidence/screenshots/18_jobs_search_react.png`
- `08_Evidence/screenshots/19_auto_apply_unauth.png`
- `08_Evidence/screenshots/bug_find_candidates.png`
- `08_Evidence/screenshots/bug_footer_links.png`
- `08_Evidence/screenshots/resp_mobile_375x812_home.png`
- `08_Evidence/screenshots/resp_mobile_375x812_jobs.png`
- `08_Evidence/screenshots/resp_tablet_768x1024_home.png`
- `08_Evidence/screenshots/resp_tablet_768x1024_jobs.png`
- `09_Final_Report/final_qa_report.md`
- `09_Final_Report/final_qa_report.pdf`
- `09_Final_Report/release_recommendations.md`
- `09_Final_Report/test_execution_summary.xlsx`
- `AGENTS.md`
- `README.md`
- `SUBMISSION_CHECKLIST.md`
