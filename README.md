# Playwright E-commerce Automation

[![CI](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/playwright.yml)
[![Full Regression](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/regression.yml/badge.svg)](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/regression.yml)

End-to-end UI test automation for [SauceDemo](https://www.saucedemo.com), built with Playwright and TypeScript using the Page Object Model.

## Tech stack

- Playwright Test
- TypeScript (with type checking in CI)
- Page Object Model (pages and reusable components)
- Data-driven tests with typed JSON test data
- Environment variables for credentials (`.env` locally, GitHub Secrets in CI)
- GitHub Actions for CI
- Chromium, Firefox and WebKit

## What's tested

- Login: valid user, plus data-driven negative cases (locked out user, empty username, empty password, wrong password)
- Inventory page (logo, cart icon, URL)
- Sorting by name and price
- Data-driven product checks: price and add to cart for each product
- Add to cart, remove from cart and cart badge
- Product details page

## Project structure

```
src/
  pages/        Page objects (LoginPage, InventoryPage, SingleItemPage...)
  components/   Shared parts of the page (header, side menu)
  data/         Test data types (types.ts) and the valid user (users.ts)
  fixtures/     Custom test fixtures
  utils/        Helpers
test-data/      JSON test data (login-cases.json, products.json)
tests/          Test files, grouped by feature
.github/
  workflows/    CI pipelines (playwright.yml, regression.yml)
.env.example    Template for the environment variables
```

## Data-driven tests

Test data lives in JSON files under `test-data/`, and each row becomes its own test:

```typescript
for (const data of loginCases as LoginCase[]) {
  test(`login fails: ${data.id}`, async ({ page }) => { ... });
}
```

To add a new test case, add a new row to the JSON file. No code changes needed.

The valid login is a separate test (not in the JSON), because it checks a different result: the inventory page opens instead of an error message.

## Environment variables

Login credentials are not stored in the code. They are read from environment variables:

| Variable | Description |
|---|---|
| `TEST_USERNAME` | Username for the valid user |
| `TEST_PASSWORD` | Password for the valid user |

- **Locally:** from a `.env` file, loaded with `dotenv`. This file is in `.gitignore` and is never committed.
- **In CI:** from GitHub repository secrets (Settings → Secrets and variables → Actions).

## Run locally

```bash
npm ci                                   # install packages
npx playwright install                   # install browsers
cp .env.example .env                     # create your .env file, then fill in the values
                                         # (Windows PowerShell: Copy-Item .env.example .env)
npx playwright test                      # run all tests
npx playwright test --grep "@smoke"      # run smoke tests only
npx tsc --noEmit                         # check TypeScript types
npx playwright show-report               # open the HTML report
```

## CI pipeline

| Workflow | When it runs | What it does |
|---|---|---|
| **CI** | Every push | Type check + `@smoke` tests |
| **Full Regression** | Daily at 00:30 UTC, or manually from the Actions tab | All tests |

Both workflows run on Chromium, Firefox and WebKit, read credentials from GitHub Secrets, and save the HTML report as a downloadable artifact.