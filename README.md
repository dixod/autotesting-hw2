# DemoQA Playwright Tests

Automated UI tests for https://demoqa.com using Playwright and Page Object Model.

## Install

```powershell
npm install
npx playwright install
```

## Run All Tests

```powershell
npx playwright test
```

## Run by Browser

Chromium:

```powershell
npm run test:chrome
```

Firefox:

```powershell
npm run test:firefox
```

## Run With Viewport

1920x1080:

```powershell
$env:VIEWPORT_WIDTH=1920; $env:VIEWPORT_HEIGHT=1080; npx playwright test
```

1366x768:

```powershell
$env:VIEWPORT_WIDTH=1366; $env:VIEWPORT_HEIGHT=768; npx playwright test
```

## Run With Workers

```powershell
$env:workers=2; npx playwright test
```

## Run by Keyword

Use `runThis` to run tests by keyword:

```powershell
$env:runThis="alerts"; npx playwright test
```

Examples:

```powershell
$env:runThis="Form"; npx playwright test
$env:runThis="Select"; npx playwright test
```

## Report

HTML report is generated in:

```text
reports/
```

Open report:

```powershell
npm run test:report
```

## Screenshots

Screenshots are saved automatically for failed tests.

Test results are saved in:

```text
test-results/
```

## CI/CD

GitHub Actions workflow:

```text
.github/workflows/playwright.yml
```

The workflow runs on push, pull request, and daily schedule.

Reports and test results are uploaded as GitHub Actions artifacts.
