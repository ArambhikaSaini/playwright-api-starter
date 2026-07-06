# Playwright API + UI Starter

A Playwright (JavaScript) automation portfolio project covering both REST API
testing and browser-based UI testing — built to demonstrate core QA
automation skills: status code and response-schema validation, negative/error
case coverage, and end-to-end UI flow testing.

## Tech stack

- [Playwright Test](https://playwright.dev/) — test runner for both API and browser automation
- [dummyjson.com](https://dummyjson.com/) — public REST API used for auth and user CRUD tests
- [practicetestautomation.com/practice-test-login](https://practicetestautomation.com/practice-test-login/) — practice site used for the UI login test

## What's inside

```
tests/
  auth.api.spec.js    -> POST /auth/login: valid login, wrong password, missing password
  users.api.spec.js   -> GET/POST/PUT /users: fetch, 404 on missing user, create, update, update-404
  login.ui.spec.js    -> Login form: valid login, invalid username, invalid password
playwright.config.js  -> Separate projects for API tests vs. UI tests, each with their own base URL
.github/workflows/    -> GitHub Actions CI pipeline, runs the suite on every push/PR
```

## Setup

```bash
npm install
npx playwright install
```

No API keys or accounts needed — both dummyjson.com and the practice login site are open, public endpoints.

## Running tests

```bash
npx playwright test                          # run everything, headless
npx playwright test --headed                 # watch the browser for UI tests
npx playwright test tests/auth.api.spec.js    # run a single file
npx playwright show-report                    # open the HTML report after a run
```

## Notes

- `POST /users/add` and `PUT /users/:id` on dummyjson.com are simulated —
  they return a realistic response but don't actually persist changes. Good
  to know when explaining these tests: they verify the API's response
  contract, not real data persistence.
- UI selectors in `login.ui.spec.js` are inline rather than using a Page
  Object Model, since there's currently only one UI test file. That's the
  natural next refactor once a second UI flow is added.
