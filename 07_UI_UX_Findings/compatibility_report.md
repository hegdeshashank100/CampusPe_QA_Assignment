# Browser & Device Compatibility Report

- **Target:** `https://preprod-5927.campuspe.com/`
- **Evaluation Date:** 2026-12-02

## Executed Browser Coverage

| Browser / Engine | Version | Execution Method | Status | Observations |
| :--- | :--- | :--- | :---: | :--- |
| **Google Chrome** | 158 (Windows 11) | Live CDP (`127.0.0.1:9222`) | **Executed** | Full manual & exploratory testing across `/`, `/jobs/`, `/explore*`, `/job/*`, `/coming-soon/*`, and auth modals. |
| **Chromium** | 159 (`playwright chromium-1255`) | Automated Playwright Test (`@playwright/test 1.52.0`) | **Executed** | 10 automated E2E specs + 5 responsive viewport audits + DOM/a11y/security checks. |
| **Mozilla Firefox** | N/A | Not installed in local Playwright cache | **NOT TESTED** | Only Chromium binary (`chromium-1255`) was installed within assignment setup; cross-engine CSS/font rendering on Gecko is unverified. |
| **Apple WebKit / Safari** | N/A | Not installed in local Playwright cache | **NOT TESTED** | WebKit binary not installed; Safari-specific behaviors (e.g., date/tel input styling, backdrop-filter, smooth scroll) are unverified. |

## Device Viewport Coverage (Verified in Chromium)
- **Mobile (`375×812`, `390×844`):** Verified clean vertical stacking, `0px` horizontal overflow, and mobile drawer toggle (`Open menu`).
- **Tablet (`768×1024`):** Verified clean layout and responsive header (`68px`, hamburger menu active).
- **Desktop (`1366×768`, `1920×1080`):** Verified full desktop top bar, multi-column grids, and modal centering without clipping.

## Recommendation
Before production release, execute smoke regression on **Firefox** and **WebKit/Safari (iOS & macOS)** via `npx playwright install firefox webkit` to confirm modal backdrop rendering, font fallback, and voice-search button (`Search by voice`) capability detection across non-Chromium engines.
