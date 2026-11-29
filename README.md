# Playwright E-commerce Automation

[![Playwright Tests](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/gayanhere/playwright-ecommerce-automation/actions/workflows/playwright.yml)

End-to-end UI test automation for [SauceDemo](https://www.saucedemo.com), built with Playwright and TypeScript using the Page Object Model.

## Tech stack

- Playwright Test
- TypeScript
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
```

## Run locally

```bash
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```

## CI

Tests run automatically on GitHub Actions on every push, and can also be started manually from the Actions tab. The HTML report is saved as an artifact on each run.