# HyperWin Web Page Automation

A TypeScript and Playwright framework for automating the HyperWin web page.

## Setup

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
```

Set `BASE_URL` in `.env` to the HyperWin deployment you want to automate. The default is `https://example.com`, which keeps the starter smoke test runnable before the application URL is known.

## Run

```powershell
npm test
npm run test:headed
npm run test:debug
npm run report
npm run typecheck
```

## Structure

- `src/pages`: page objects and selectors
- `src/fixtures`: reusable Playwright fixtures
- `tests`: user-facing automation scenarios
- `playwright.config.ts`: browser, URL, retry, trace, and reporting settings

When the HyperWin page is available, add stable selectors and workflows to `src/pages`, then keep scenario-level assertions in `tests`.