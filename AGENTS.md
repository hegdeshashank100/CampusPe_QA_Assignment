# CampusPe QA Assignment – Agent & Engineering Guidelines

## Target Environment
- **Application:** CampusPe (Pre-Production ONLY)
- **URL:** `https://preprod-5927.campuspe.com/`
- **Framework:** Playwright (`@playwright/test`) with JavaScript
- **API Testing:** Postman / Playwright `APIRequestContext`

## Mandatory Testing Rules
1. Test **exclusively** in `https://preprod-5927.campuspe.com/`. Never access production.
2. Use only authorized test accounts and synthetic testing data.
3. Never submit actual job applications or alter/delete real user data.
4. Never perform destructive testing, intrusive security scans, unauthorized access attempts, or high-volume load testing.
5. Never bypass authentication, permissions, or anti-bot checks.
6. Never fabricate features, defects, screenshots, API results, or test execution outcomes.
7. Never mark an unexecuted test as `PASS`. Mark inaccessible functionality as `BLOCKED` with reason.
8. Never store passwords, OTPs, or authentication tokens in source code, reports, or Git.
9. Obtain user approval before performing sensitive actions, authentication steps requiring OTP/credentials, or data-modifying operations.

## Execution Metrics Formula
```text
Pass Rate (%) = PASS / (PASS + FAIL) * 100
```
(`BLOCKED` and `NOT TESTED` cases are excluded from the denominator and reported separately.)
