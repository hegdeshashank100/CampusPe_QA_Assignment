# CampusPe Playwright Automation Framework

Page Object Model (POM) test automation suite built with **Playwright Test** and **JavaScript** targeting `https://preprod-5927.campuspe.com/`.

## Folder Structure
- `playwright.config.js`: Playwright configuration (Chromium, HTML/JSON reporters, failure screenshots, first-retry traces).
- `pages/`: Page Object classes (`LandingPage.js`, `AuthModalPage.js`, `JobsPage.js`, `ExplorePage.js`).
- `fixtures/baseFixture.js`: Custom Playwright test fixtures injecting Page Objects.
- `test-data/syntheticData.js`: 100% synthetic test inputs (zero real credentials).
- `utils/helpers.js`: Shared scroll & runtime-error helpers.
- `tests/`: Automated spec suites (`01-landing.spec.js` .. `05-routing.spec.js`).
- `reports/html-report/`: Generated Playwright HTML report.

## Setup & Execution Commands

```powershell
cd CampusPe_QA_Assignment/05_Playwright_Automation
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report reports/html-report
```

## Notes on Environment Variables
Copy `.env.example` to `.env` if overriding `BASE_URL` or `API_BASE_URL`. Never commit `.env` or any credentials.
