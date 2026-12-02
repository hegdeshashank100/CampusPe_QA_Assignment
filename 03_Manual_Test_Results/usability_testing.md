# Usability Testing Report

- **Environment:** `https://preprod-5927.campuspe.com/`
- **Execution Date:** 2026-12-02

## Positive Usability Observations
1. **Clean Auth Modals:** `Sign In` and `Create Account` modals include clear inline hints (e.g., `"8–64 characters"`, `🇮🇳 +91`), password visibility toggle (`Show password`), and prevent premature empty submissions via disabled button states.
2. **Job Search Filter Ergonomics:** `/jobs/` offers intuitive one-click filter chips (`All Types`, `Full-Time`, `Internship`, `Freelance`, `India`, `Worldwide`) plus `Work Mode` / `Sort By` popovers with live counts (`Remote 1,577`, `Hybrid 203`, `In-Office 2,519`).
3. **Shareable Job Detail State:** Clicking `View Details` updates the URL query (`?job=...`) while keeping the list context accessible behind the dialog.
4. **Explore Directory Structure:** `/explore` provides clear counts by job type, city, and field for fast browsing.

## Usability Pain Points & Recommendations
1. **False Affordance on Landing Feed Tabs (`TC-005`):** The `All / Colleges / Jobs / Internships / Freelance / Part-time` pill bar visually mimics interactive tabs (`_tabActive`) but does not respond to clicks, confusing users expecting live preview filtering.
2. **Dead `Find Candidates Now` Action (`TC-006`):** Users who fill a job description and click `Find Candidates Now` receive no feedback, error message, or modal—they are silently scrolled up.
3. **Misleading `I’m Hiring` Onboarding Path (`TC-015`):** Employers clicking `Sign Up → I’m Hiring` land on a page titled *"CampusPe for College"*, creating immediate role confusion.
4. **Dead Footer Links (`TC-008`):** 15 footer links point to `#`, leaving users with no target content for `About Us`, `Blogs`, `Careers`, `Cookie Policy`, or `Grievance Redressal`.
5. **Unrecoverable Browser 404 (`TC-037`, `TC-038`):** Refreshing `/coming-soon/*` shows Chrome's raw error page with no "Back to CampusPe" navigation.
6. **WhatsApp Modal Timing / Re-open Clarity (`TC-032`):** Dismissing or avoiding the WhatsApp prompt relies on `Maybe later`, while `Join Community →` links externally to WhatsApp Channel rather than re-opening the modal.
