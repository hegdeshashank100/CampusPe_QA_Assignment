# Bug Evidence Index

| Bug ID | Bug Title | Related Test Cases | Evidence Artifacts |
| :--- | :--- | :--- | :--- |
| **BUG-001** | Sign Up `"I’m Hiring"` routes to `/coming-soon/college` | `TC-015` | [16_signup_hiring_dest.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/16_signup_hiring_dest.png) |
| **BUG-002** | Direct URL / refresh on `/coming-soon/*` returns HTTP 404 | `TC-037` | [07_coming_soon_college.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/07_coming_soon_college.png), [08_coming_soon_company.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/08_coming_soon_company.png) |
| **BUG-003** | `"Find Candidates Now"` CTA performs no search or modal feedback | `TC-006` | [bug_find_candidates.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/bug_find_candidates.png) |
| **BUG-004** | 15 footer `href="#"` placeholders & prod Privacy link | `TC-008` | [bug_footer_links.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/bug_footer_links.png) |
| **BUG-005** | Non-India jobs appear under active `"India"` filter | `TC-025` | [04_jobs.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/04_jobs.png) |
| **BUG-006** | Opportunity Feed category pills are static non-interactive `<span>` | `TC-005` | [01_landing_page.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/01_landing_page.png) |
| **BUG-007** | Unknown routes render raw Chrome 404 screen | `TC-038` | [09_404_check.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/09_404_check.png) |
| **BUG-008** | Broken company favicon 404 console errors on `/jobs/` | `TC-033` | [04_jobs.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/04_jobs.png), [console_events.json](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/console_logs/console_events.json) |
| **BUG-009** | Stray `</>` JSX text in Hiring card & `"global exposer"` typo | `TC-004`, `TC-009` | [01_landing_page.png](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/screenshots/01_landing_page.png) |
| **BUG-010** | `GET /api/auth/me` throttled with HTTP 429 during burst navigation | `TC-012`, `TC-019` | [network_events.json](file:///d:/CampusPe/CampusPe_QA_Assignment/08_Evidence/network_logs/network_events.json) |
