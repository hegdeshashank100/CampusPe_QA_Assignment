# CampusPe API Test Plan

- **API Base URL:** `https://api-preprod.campuspe.com/`
- **Execution Engine:** Playwright `APIRequestContext` + Postman Collection v2.1
- **Discovery Source:** Legitimate browser network traffic captured on `https://preprod-5927.campuspe.com/` during Phase 1 & Phase 4 (no endpoint guessing or hidden route enumeration).

## 1. Discovered Endpoints In Scope
| Method | Endpoint | Purpose | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/auth/me` | Retrieve current authenticated user session (`null` when logged out) | Optional / Session Cookie |
| `GET` | `/api/jobs/live` | Paginated live job feed with country, sort, workplace, keyword, limit, offset filters | Public |
| `POST` | `/api/jobs/live/track` | Lightweight telemetry / view tracking for live job feed | Public |

## 2. Out-of-Scope / Blocked Endpoints
- Authenticated mutation endpoints (candidate profile updates, resume parsing submission, job application submission, waitlist spam) are **excluded / BLOCKED** to comply with assignment safety rules and because no authorized test credentials were supplied.

## 3. Validation Dimensions
1. HTTP status code correctness (`200`, `204`, `400`/`422`, `401`/`405`).
2. JSON response structure & required schema keys.
3. Content-Type header validation (`application/json`).
4. Query parameter filtering (`country`, `sort`, `workplace`, `similar`, `prefQ`, `limit`, `offset`).
5. Negative & boundary handling (`offset=-1`, `limit=9999`, `limit=abc`, unsupported HTTP methods, empty/invalid JSON bodies).
6. Non-destructive security header & cookie observation.
