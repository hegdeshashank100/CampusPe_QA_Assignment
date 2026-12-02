# Responsive Design Testing Report

- **Target:** `https://preprod-5927.campuspe.com/` (`/` and `/jobs/`)
- **Execution Date:** 2026-12-02
- **Engine:** Playwright Chromium 159 (automated DOM overflow & element-clipping audit)

## Viewport Matrix Results

| Viewport | Route | Inner Width | Scroll Width | Horizontal Overflow | Header Height | Hamburger Menu Visible | Clipped Elements |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Mobile (375 × 812)** | `/` | 375 | 375 | No (`0px`) | 68px | Yes | 0 |
| **Mobile (375 × 812)** | `/jobs/` | 375 | 375 | No (`0px`) | 68px | Yes | 0 |
| **Mobile (390 × 844)** | `/` | 390 | 390 | No (`0px`) | 68px | Yes | 0 |
| **Mobile (390 × 844)** | `/jobs/` | 390 | 390 | No (`0px`) | 68px | Yes | 0 |
| **Tablet (768 × 1024)** | `/` | 768 | 768 | No (`0px`) | 68px | Yes | 0 |
| **Tablet (768 × 1024)** | `/jobs/` | 768 | 768 | No (`0px`) | 68px | Yes | 0 |
| **Desktop (1366 × 768)** | `/` | 1366 | 1366 | No (`0px`) | 76px | No | 0 |
| **Desktop (1366 × 768)** | `/jobs/` | 1366 | 1366 | No (`0px`) | 76px | No | 0 |
| **Desktop (1920 × 1080)** | `/` | 1920 | 1920 | No (`0px`) | 80px | No | 0 |
| **Desktop (1920 × 1080)** | `/jobs/` | 1920 | 1920 | No (`0px`) | 80px | No | 0 |

## Observations & Evidence
- **Zero Horizontal Overflow:** Both `/` and `/jobs/` adapt cleanly across all 5 tested breakpoints from `375px` mobile to `1920px` full HD without horizontal scrolling (`scrollWidth === innerWidth`).
- **Responsive Navigation:** The `Open menu` hamburger control renders cleanly at `≤768px` and hides at `≥1366px`.
- **Screenshots:**
  - [resp_mobile_375x812_home.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/resp_mobile_375x812_home.png)
  - [resp_mobile_375x812_jobs.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/resp_mobile_375x812_jobs.png)
  - [resp_tablet_768x1024_home.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/resp_tablet_768x1024_home.png)
  - [resp_tablet_768x1024_jobs.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/resp_tablet_768x1024_jobs.png)
