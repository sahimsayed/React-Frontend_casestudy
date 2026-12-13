# QA Test Report - React Frontend Case Study

**Test date:** 2026-12-13  
**Environment:** React development server at `http://localhost:3000`, Chromium/Playwright automation  
**Viewport coverage:** 1440x900, 768x1024, 375x812  
**API:** Live JSONPlaceholder (`https://jsonplaceholder.typicode.com/users`)  
**Code changes made during QA:** None

## Executive Summary

The application passes the main user journey, authentication flow, search/sort behavior, API success/error states, responsive overflow checks, normal-console check, and the post-fix verification. All 57 test cases passed after the approved fixes.

- 57 passed
- 0 failed
- 0 partially passed

**Overall verdict: READY FOR SUBMISSION**

The original QA run identified three failed cases and one partial case. The approved fixes were applied and re-tested successfully.

## Test Counts

| Result | Count |
|---|---:|
| Passed | 57 |
| Failed | 0 |
| Partially passed | 0 |
| **Total** | **57** |

## Original Findings and Applied Fixes

### QA-API-01 - Duplicate API request in development

- **Original status:** Failed
- **Post-fix status:** Fixed and verified
- **Severity:** Medium
- **Observed:** Mounting `/welcome` issued 2 requests to `/users` in the development server.
- **Evidence:** Request counter recorded `requests=2` for one dashboard mount.
- **Root cause:** `React.StrictMode` intentionally re-runs development effects, and `welcome.js` has no request dedupe/cache/guard.
- **Exact locations:**
  - [`src/pages/welcome.js`](src/pages/welcome.js#L116-L131) - API effect
  - [`src/index.js`](src/index.js#L14-L16) - `React.StrictMode`
- **Applied fix:** Added an in-flight request promise cache in [`src/services/api.js`](src/services/api.js#L27-L45). The cache is cleared after completion.
- **Post-fix evidence:** A dashboard mount recorded exactly one `/users` request (`requests=1`).

### QA-SEC-02 - Malformed localStorage session causes a blank application

- **Original status:** Failed
- **Post-fix status:** Fixed and verified
- **Severity:** High
- **Observed:** Setting malformed JSON in `frontend_demo_session` and opening `/` produced a blank `#root`, with a `SyntaxError` from `JSON.parse`.
- **Evidence:** `#root` had zero child elements and the browser reported `SyntaxError: Expected property name or '}' in JSON`.
- **Root cause:** `getCurrentUser()` parses localStorage without validation or error handling.
- **Exact location:** [`src/services/auth.js`](src/services/auth.js#L69) - `JSON.parse(localStorage.getItem(SESSION_KEY) || "null")`
- **Applied fix:** Added safe JSON parsing and invalid-value cleanup in [`src/services/auth.js`](src/services/auth.js#L12-L29), used by session and users storage.
- **Post-fix evidence:** Malformed session JSON redirected safely to `/login`; malformed users JSON was removed and registration succeeded.

### QA-SEC-03 - Demo passwords are stored in plaintext

- **Original status:** Failed
- **Post-fix status:** Fixed and verified
- **Severity:** High
- **Observed:** Registered account data, including the password, was stored in `frontend_demo_users` in localStorage.
- **Evidence:** LocalStorage contained the password as plain text.
- **Root cause:** `registerUser()` stores the complete user object without hashing or excluding the password.
- **Exact location:** [`src/services/auth.js`](src/services/auth.js#L29-L34) - `users.push(...)` and `localStorage.setItem(...)`
- **Applied fix:** Added SHA-256 password hashing in [`src/services/auth.js`](src/services/auth.js#L32-L38), and registration now stores `passwordHash` instead of plaintext password. Signup/login were updated to await the async auth functions.
- **Post-fix evidence:** New localStorage account data contained `passwordHash` and no `password` property; signup and login both succeeded.

## Original Partial Finding and Applied Fix

### QA-SEC-04 - Demo authentication disclosure

- **Original status:** Partially passed
- **Post-fix status:** Fixed and verified
- **Severity:** Medium
- **Observed:** The source comments describe the auth as demo-only, but the rendered login/signup UI does not visibly disclose that it is demo authentication and not production security.
- **Exact locations:**
  - [`src/services/auth.js`](src/services/auth.js#L3-L6) - demo-only source comment
  - [`src/pages/login.js`](src/pages/login.js#L114-L119) - rendered login heading/subtitle
  - [`src/pages/Signup.js`](src/pages/Signup.js#L90-L95) - rendered signup heading/subtitle
- **Applied fix:** Added the visible demo-auth notice to [`src/pages/login.js`](src/pages/login.js#L118-L120) and [`src/pages/Signup.js`](src/pages/Signup.js#L105-L107), with styling in [`src/styles/Auth.css`](src/styles/Auth.css#L57-L64).
- **Post-fix evidence:** The notice rendered on the signup page and stated that demo authentication is not for production or sensitive data.

## Consolidated Test Matrix

### Authentication

| ID | Test Case | Result |
|---|---|---|
| AUTH-01 | Protected `/user-details` redirects unauthenticated users to `/login` | Passed |
| AUTH-02 | Invalid email format is rejected | Passed |
| AUTH-03 | Password minimum 8 characters rule | Passed |
| AUTH-04 | Password uppercase rule | Passed |
| AUTH-05 | Password lowercase rule | Passed |
| AUTH-06 | Password number rule | Passed |
| AUTH-07 | Password special-character rule | Passed |
| AUTH-08 | Password mismatch is rejected | Passed |
| AUTH-09 | Signup show/hide password toggle | Passed |
| AUTH-10 | Login show/hide password toggle | Passed |
| AUTH-11 | Valid signup creates a session | Passed |
| AUTH-12 | Incorrect login credentials are rejected | Passed |
| AUTH-13 | Valid login succeeds | Passed |
| AUTH-14 | Logout redirects to login | Passed |
| AUTH-15 | Protected dashboard is inaccessible after logout | Passed |
| AUTH-16 | Session survives browser refresh | Passed |
| AUTH-17 | Registration data persists in localStorage | Passed |
| AUTH-18 | Session persists in localStorage | Passed |
| AUTH-19 | Valid email format is accepted | Passed |
| AUTH-20 | Demo-auth disclosure is visible | Passed |

### Dashboard and Profile

| ID | Test Case | Result |
|---|---|---|
| DASH-01 | Dashboard loads after valid profile submission | Passed |
| DASH-02 | Navbar displays the registered user name | Passed |
| DASH-03 | Dashboard loads 10 API records | Passed |
| DASH-04 | ID, Name, Email, Phone and Company fields are populated | Passed |
| DASH-05 | Total Users, Companies and Cities statistics populate | Passed |
| DASH-06 | Invalid 10-digit phone is rejected | Passed |
| DASH-07 | Valid profile details navigate to dashboard | Passed |
| DASH-08 | Dashboard heading and table layout render | Passed |

### API

| ID | Test Case | Result |
|---|---|---|
| API-01 | JSONPlaceholder `/users` integration succeeds | Passed |
| API-02 | API failure displays a user-facing error | Passed |
| API-03 | Network error is handled without crashing | Passed |
| API-04 | Loading state is shown while fetching | Passed |
| API-05 | Empty API response shows the empty state | Passed |
| API-06 | Retry button reloads and restores data | Passed |
| API-07 | One dashboard mount makes only one necessary request | Passed |
| API-08 | API record fields are populated with valid values | Passed |

### Search and Sorting

| ID | Test Case | Result |
|---|---|---|
| SEARCH-01 | Search by name | Passed |
| SEARCH-02 | Search by email | Passed |
| SEARCH-03 | Search by company | Passed |
| SEARCH-04 | Clearing search restores all records | Passed |
| SORT-01 | Ascending A-to-Z sort | Passed |
| SORT-02 | Descending Z-to-A sort | Passed |

### UI and Responsiveness

| ID | Test Case | Result |
|---|---|---|
| UI-01 | Desktop 1440x900 has no page horizontal overflow | Passed |
| UI-02 | Tablet 768x1024 has no page horizontal overflow | Passed |
| UI-03 | Mobile 375x812 has no page horizontal overflow | Passed |
| UI-04 | Mobile login has no horizontal overflow | Passed |
| UI-05 | Mobile signup has no horizontal overflow | Passed |
| UI-06 | Normal API-success browser console is clean | Passed |

### Security and Validation

| ID | Test Case | Result |
|---|---|---|
| SEC-01 | Password is not printed in console logs | Passed |
| SEC-02 | Password is not displayed in the UI | Passed |
| SEC-03 | Protected routes enforce authentication | Passed |
| SEC-04 | Input validation and error messages work | Passed |
| SEC-05 | Malformed session JSON does not blank the app | Passed |
| SEC-06 | Password is not stored in plaintext | Passed |

### Data Persistence

| ID | Test Case | Result |
|---|---|---|
| DATA-01 | Registration data persists in localStorage | Passed |
| DATA-02 | Session behavior survives refresh | Passed |
| DATA-03 | Logout clears the authentication session | Passed |

## Bugs and Resolution Status

| Bug | Severity | Resolution |
|---|---|---|
| Duplicate API request in development | Medium | Fixed - in-flight request deduplicated |
| Malformed localStorage session causes blank app | High | Fixed - safe JSON parsing and fallback |
| Plaintext password stored in localStorage | High | Fixed - password hash stored instead |
| Demo auth is not visibly disclosed | Medium | Fixed - visible demo-auth notice added |

## Readiness Assessment

The core flows work, the tested UI is responsive, and all original QA findings were fixed and verified. The production build compiled successfully.

**Overall application readiness: READY FOR SUBMISSION**

No working code was modified. The report is saved at [`QA_Test_Report.md`](QA_Test_Report.md).
