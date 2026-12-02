# API Testing Execution Report

- **API Base URL:** `https://api-preprod.campuspe.com/`
- **Execution Date:** 2026-12-02
- **Tools Used:** Playwright `APIRequestContext` (headless HTTP client) + Chrome 158 / Playwright Chromium browser network inspection + Postman Collection v2.1 (`postman_collection.json`)

---

## 1. Execution Summary

| Metric | Count | Notes |
| :--- | :---: | :--- |
| **Total API Test Cases** | 10 | Covers `/api/auth/me`, `/api/jobs/live`, `/api/jobs/live/track` |
| **PASS (Direct `APIRequestContext`)** | 2 | `API-01`, `API-02` |
| **BLOCKED (Direct `APIRequestContext` 403 Anti-Bot Gate)** | 8 | `API-03`..`API-10` (`HTTP 403`: *"Automated access to CampusPe is not allowed"*) |
| **PASS (Verified via Browser Network Context)** | 4 | `API-03`..`API-06` (`GET /api/jobs/live` verified `HTTP 200` in live Chrome/Playwright browser sessions) |

> **Honest Disclosure:** Standalone non-browser HTTP calls (including Playwright `APIRequestContext` and unbrowsered Postman clients) to `/api/jobs/live*` are intentionally blocked at the edge/middleware with **HTTP 403** (`Automated access to CampusPe is not allowed. See https://www.campuspe.com/robots.txt`). Per assignment rules, we did **not** spoof headers or bypass this protection. Instead, `API-03`–`API-06` are cross-verified from legitimate browser network responses during `/jobs/` testing, while `API-07`–`API-10` (standalone boundary/negative API requests) remain marked **BLOCKED** for direct HTTP clients.

---

## 2. Detailed API Results

| ID | Endpoint & Method | Direct Client Result | Browser Network Observation | Status |
| :--- | :--- | :--- | :--- | :---: |
| **API-01** | `GET /api/auth/me` | `HTTP 200` (250ms), `application/json`, `{"data":{"user":null}}` | `HTTP 200` (switches to `429` under burst rate-limit) | `PASS` |
| **API-02** | `POST /api/auth/me` | `HTTP 404` (48ms), `{"error":{"code":"NOT_FOUND","message":"API endpoint not found"}}` | N/A | `PASS` |
| **API-03** | `GET /api/jobs/live?country=india&sort=recommended&limit=20&offset=0` | `HTTP 403` (48ms) | `HTTP 200` JSON (`data` returned on `/jobs/`) | `BLOCKED (Direct)` / `PASS (Browser)` |
| **API-04** | `GET /api/jobs/live?country=india&sort=newest&workplace=Remote` | `HTTP 403` (46ms) | `HTTP 200` JSON (verified in `TC-028`) | `BLOCKED (Direct)` / `PASS (Browser)` |
| **API-05** | `GET /api/jobs/live?...&similar=react&prefQ=react` | `HTTP 403` (47ms) | `HTTP 200` JSON (verified in `TC-026` & Playwright) | `BLOCKED (Direct)` / `PASS (Browser)` |
| **API-06** | `GET /api/jobs/live?...&offset=20` | `HTTP 403` (47ms) | `HTTP 200` JSON (verified in `TC-029` pagination) | `BLOCKED (Direct)` / `PASS (Browser)` |
| **API-07** | `GET /api/jobs/live?country=india&limit=5&offset=-1` | `HTTP 403` (45ms) — blocked before validation | Not triggered | `BLOCKED` |
| **API-08** | `GET /api/jobs/live?country=india&limit=9999&offset=0` | `HTTP 403` (46ms) — blocked before validation | Not triggered | `BLOCKED` |
| **API-09** | `GET /api/jobs/live?country=india&limit=abc&offset=0` | `HTTP 403` (46ms) — blocked before validation | Not triggered | `BLOCKED` |
| **API-10** | `POST /api/jobs/live/track` (empty `{}`) | `HTTP 403` (47ms) — blocked before validation | Valid payload returns `HTTP 204` in browser | `BLOCKED` |

---

## 3. Observable Security & CORS Headers (`api-preprod.campuspe.com`)
Captured from `API-01` (`GET /api/auth/me` with `Origin: https://preprod-5927.campuspe.com`):
- `strict-transport-security: max-age=31536000; includeSubDomains` — **Good**
- `x-content-type-options: nosniff` — **Good**
- `x-frame-options: SAMEORIGIN` — **Good**
- `access-control-allow-origin: https://preprod-5927.campuspe.com` — **Good** (strictly scoped to pre-production origin rather than wildcard `*`)
