# Playwright QA Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Test-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-pytest-3776AB?logo=python&logoColor=white)
![CI](https://github.com/mohammedmazherali/playwright-qa-framework/actions/workflows/playwright.yml/badge.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

A production-style end-to-end test automation framework built with **Playwright**, implemented in both **TypeScript (Playwright Test)** and **Python (pytest + Playwright)**. It demonstrates the framework architecture, patterns, and CI practices used to assure quality for high-volume web, API, and data-driven applications.

> Tests run against public demo targets only ([SauceDemo](https://www.saucedemo.com) for UI, [JSONPlaceholder](https://jsonplaceholder.typicode.com) for API). No employer systems, data, or confidential information are included.

## What this demonstrates

- **Page Object Model (POM)** with reusable page classes and stable, role-based locators
- **Custom fixtures** for authenticated state, page objects, and API clients
- **UI testing**: login (positive/negative), inventory sorting, cart and checkout flows
- **API testing** with Playwright's request context: status, schema/shape, and data validation
- **Cross-browser execution**: Chromium, Firefox, and WebKit projects
- **Reliability engineering**: retries in CI, trace/screenshot/video capture on failure, HTML reporting
- **CI/CD**: GitHub Actions workflow with test artifacts uploaded on every run
- **Dual-stack fluency**: the same design implemented idiomatically in TypeScript and Python/pytest

## Architecture

```
playwright-qa-framework/
├── typescript/
│   ├── pages/          # Page Objects (Login, Inventory, Cart)
│   ├── fixtures/       # Custom Playwright Test fixtures
│   ├── tests/
│   │   ├── ui/         # UI specs
│   │   └── api/        # API specs (request context)
│   ├── utils/          # Test data and helpers
│   └── playwright.config.ts
├── python/
│   ├── pages/          # Page Objects (Python)
│   ├── tests/          # pytest UI + API specs
│   └── conftest.py     # Fixtures
└── .github/workflows/  # CI pipeline
```

Design principles: tests read like specifications; locators live in page objects, never in specs; every test is independent and parallel-safe; failures produce traces you can replay.

## Run the TypeScript suite

```bash
cd typescript
npm install
npx playwright install --with-deps
npm test                 # all projects
npm run test:ui          # UI specs only
npm run test:api         # API specs only
npm run report           # open the HTML report
```

## Run the Python suite

```bash
cd python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
playwright install
pytest                   # UI + API
pytest -m api            # API only
```

## Configuration

Copy `typescript/.env.example` to `typescript/.env` to override the base URL, API URL, or demo credentials. Defaults target the public demo sites, so the suites run with zero setup.

## Author

**Mohammed Mazher Ali** — Senior Quality Assurance Engineer
8+ years assuring quality for healthcare, retail, and e-commerce platforms: Playwright, Selenium, API/ETL/UAT testing, Jenkins & GitHub Actions CI/CD.

- LinkedIn: https://www.linkedin.com/in/mali111/
- Email: ali1209mazher@gmail.com

## License

MIT — see [LICENSE](LICENSE).
