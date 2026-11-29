# Playwright E-commerce Automation

[![CI](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/playwright.yml)
[![Full Regression](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/regression.yml/badge.svg)](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/regression.yml)

End-to-end UI test automation for [SauceDemo](https://www.saucedemo.com), built with Playwright and TypeScript using the Page Object Model.

## Tech stack

- Playwright Test
- TypeScript (with type checking in CI)
- Page Object Model (pages and reusable components)
- GitHub Actions for CI
- Chromium, Firefox and WebKit

## What's tested

- Login (valid user, locked out user)
- Inventory page (logo, cart icon, URL)
- Sorting by name and price
- Add to cart and cart badge
- Product details page

## Project structure

```
src/
  pages/        Page objects (LoginPage, InventoryPage, SingleItemPage...)
  components/   Shared parts of the page (header, side menu)
  fixtures/     Custom test fixtures
  utils/        Helpers
tests/          Test files, grouped by feature
.github/
  workflows/    CI pipelines (playwright.yml, regression.yml)
```

## Run locally

```bash
npm ci                                   # install packages
npx playwright install                   # install browsers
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

Both workflows run on Chromium, Firefox and WebKit, and save the HTML report as a downloadable artifact.