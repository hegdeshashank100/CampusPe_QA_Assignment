# CampusPe Synthetic Test Data Specification

All test data used across manual, automated, and API tests is **100% synthetic**. No real user credentials, personal phone numbers, or production accounts are used or stored.

## 1. Synthetic Authentication & Form Data
| Data Key | Value | Usage |
| :--- | :--- | :--- |
| `invalidEmail_noAt` | `qa-invalid-email` | Negative email format validation (Sign In, Sign Up, Reset Password, Waitlist) |
| `invalidEmail_noDomain` | `qa.user@` | Negative email format validation |
| `syntheticNonExistentEmail` | `qa.synthetic.nonexistent.2026@example.test` | Invalid login credential test (no real account targeted) |
| `syntheticPassword_validLen` | `QaTest!2026#Valid` | Testing form enablement / password toggle (non-real account) |
| `syntheticPassword_short` | `Ab1!` | Boundary test (< 8 characters on Sign Up) |
| `syntheticPassword_long` | `'A'.repeat(65)` | Boundary test (> 64 characters on Sign Up) |
| `syntheticMobile_validFormat` | `9000000000` | Synthetic 10-digit Indian mobile format (never submitted to trigger real SMS/WhatsApp) |
| `syntheticMobile_short` | `12345` | Negative mobile/WhatsApp length validation |
| `syntheticMobile_alpha` | `abcdefghij` | Negative non-numeric mobile/WhatsApp validation |
| `syntheticName` | `QA Synthetic Candidate` | Synthetic Candidate name input validation |

## 2. Synthetic Job Search & JD Inputs
| Data Key | Value | Usage |
| :--- | :--- | :--- |
| `searchKeyword_valid` | `React` | `/jobs/` keyword search (`Ask CampusPe anything...`) |
| `searchKeyword_special` | `@#$%^&*()` | Edge-case search handling (no crash / graceful empty state) |
| `searchKeyword_noMatch` | `zzzzqqqq9999nonexistentrole` | Empty-state verification in `/jobs/` |
| `searchLocation_city` | `Bengaluru` | `/jobs/` location filter input |
| `syntheticJD_text` | `Looking for a Junior QA & Full Stack Intern with JavaScript and Playwright skills in Bengaluru.` | Landing page JD textarea validation |
| `boundaryJD_empty` | `""` | Empty JD submission check |
