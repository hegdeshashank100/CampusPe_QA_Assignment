# UI/UX Findings Report

- **Target:** `https://preprod-5927.campuspe.com/`
- **Evaluation Date:** 2026-12-02
- **Browser:** Google Chrome 158 & Playwright Chromium 159

## 1. Visual Consistency & Design Quality
- **Strengths:** Cohesive modern typography, clean card spacing, consistent pill styling on `/jobs/`, clear modal hierarchy (`Welcome Back !`, `Welcome to CampusPe`, `Create Account`), and crisp mobile app mockup visuals after scroll.
- **Visual Defects Observed:**
  - **Stray JSX Markup (`BUG-009`):** Hero `"I'm Hiring"` card displays literal `</>` text above the `Join Waitlist` button.
  - **Copy Typo (`BUG-009`):** Opportunity Feed IIM Bangalore card contains `"global exposer"` instead of `"global exposure"`.
  - **Broken Company Favicons (`BUG-008`):** On `/jobs/`, external `gstatic.com/faviconV2` failures leave broken image icons (`naturalWidth === 0`) for employers such as `eyebot` and `weir.com`.

## 2. Usability & Interaction Findings
- **False Affordance (`BUG-006`):** Landing page `CampusPe Opportunity Feed` tabs (`All`, `Colleges`, `Jobs`, `Internships`, `Freelance`, `Part-time`) use active-tab styling (`_tabActive_1lvai_391`) on plain `<span>` elements without click handlers.
- **Silent Dead CTA (`BUG-003`):** `Find Candidates Now` on `/` silently scrolls upward with zero results, toast, or modal prompt.
- **Role Mismatch (`BUG-001`):** `Sign Up → I’m Hiring` routes to `/coming-soon/college` (*"CampusPe for College"*).
- **Incomplete Navigation (`BUG-004`, `BUG-007`):** 15 footer links point to `#`, `Privacy Policy` points to production (`www.campuspe.com/privacy`), and direct/unknown routes hit Chrome's default 404 screen (`BUG-002`, `BUG-007`).
- **Positive Interactions:** `Sign In` / `Create Account` disabled-button validation, `Show password` toggle, `/jobs/` live API filtering, `?job=` URL synchronization, and `/explore` breadcrumb navigation all work smoothly.

## 3. Page Load & Security Header Observations (Phase 10 Non-Destructive)
| Route | TTFB (ms) | DOMContentLoaded (ms) | Load Event (ms) | NetworkIdle (ms) |
| :--- | :---: | :---: | :---: | :---: |
| `/` | 1084 | 2615 | 2616 | 4466 |
| `/jobs/` | 811 | 2723 | 2724 | 3883 |
| `/explore` | 251 | 340 | 341 | 856 |

- **Security Headers (`/`, `/jobs/`, `/explore`):** `strict-transport-security: max-age=31536000`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy` restricting camera/geolocation/payment/usb, and `content-security-policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self' https://wa.me https://api.whatsapp.com` (note: no `script-src` directive observed in CSP).
