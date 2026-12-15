# XQA – Playwright automation

End-to-end browser tests for https://www.xqa.io, written in JavaScript with Playwright, using the Page Object Model and Allure reporting.

## Prerequisites

Install these once on your machine:

| Tool | Version | Why | Check with |
| --- | --- | --- | --- |
| [Node.js](https://nodejs.org) | 20.19 or newer | Runs Playwright and the tests | `node -v` |
| [npm](https://www.npmjs.com/) | Included with Node.js | Installs project dependencies | `npm -v` |
| [Java](https://adoptium.net) | 17 or newer | Needed to build and open Allure reports with the Allure CLI | `java -version` |
| [Chromium](https://www.playwright.dev/docs/browsers) | Latest Playwright-supported build | Browser used by the test suite | `npx playwright install chromium` |

> After installing Node.js or Java, close and reopen your terminal so it picks up the new `PATH`.

## Setup (first time only)

Open a terminal in the project folder and run:

```powershell
# 1. Install the project dependencies
npm install

# 2. Download the Chromium browser used by Playwright
npx playwright install chromium

# 3. Create the environment file
Copy-Item .env.example .env
```

If `.env.example` is not present, create `.env` manually in the project root:

```text
BASE_URL=https://www.xqa.io/
```

The `BASE_URL` value is used by `playwright.config.js`. If it is missing, the configuration defaults to `https://www.xqa.io/`.

## Running the tests

### Run the complete test suite

```powershell
npx playwright test
```

The configuration runs Chromium in headed mode and uses a 1-second delay between actions so the browser activity is easier to watch.

### All commands

| Command | What it does |
| --- | --- |
| `npx playwright test` | Runs all tests in Chromium |
| `npx playwright test --headed` | Runs all tests with the browser visible |
| `npx playwright test --debug` | Opens Playwright Inspector for step-by-step debugging |
| `npx playwright test --ui` | Opens Playwright UI mode |
| `npx playwright test tests/test/projectTest.spec.js` | Runs the main test specification |
| `npx playwright show-report` | Opens the Playwright HTML report |
| `npx allure serve allure-results` | Builds and opens the Allure report |

### Running some of the tests

```powershell
# Run tests by a name or feature group
npx playwright test -g "Home page"
npx playwright test -g "Practice Page"

# Run one test with the browser visible
npx playwright test -g "Contact page Test" --headed

# Run the main specification
npx playwright test tests/test/projectTest.spec.js
```

## Viewing the results

| Output | Where |
| --- | --- |
| Playwright HTML report | `npx playwright show-report` |
| Allure report | `npx allure serve allure-results` |
| JUnit report | `results.xml` |
| JSON report | `results.json` |
| Allure raw results | `allure-results/` |
| Existing Allure HTML report | `allure-report/` |
| Existing Playwright HTML report | `playwright-report/` |
| Last test run status | `test-results/.last-run.json` |
| Screenshots for failed tests | `screenshots/failures/` |

The configuration retains videos and traces for failed tests, saves screenshots only on failure, and the custom fixture also writes a full-page screenshot to `screenshots/failures/`. In the Playwright HTML report, open an individual test to inspect its steps and attachments.

> Do not open `allure-report/index.html` directly. Opened as a plain file, it may remain on the loading screen. Use `npx allure serve allure-results` instead.

## Project structure

```text
tests/
  test/
    projectTest.spec.js      Main test specification
  pages/                     Page Object classes
    AFW/                     Browser windows and alerts
    Accessibility/           Keyboard navigation
    Advanced/                Shadow DOM, frames and wait scenarios
    AdsTesting/              Responsive ad behavior
    BookStore/               Login page
    Elements/                Web tables and dynamic properties
    Forms/                   Practice form
    Interactions/            Drag, scroll and resize interactions
    Performance/             Lazy loading
    Widgets/                 Accordions, menus, sliders and tooltips
fixtures/
  testFixtures.js            Custom Playwright fixture and failure screenshot hook
utils/
  adBlock.js                 Blocks ad and analytics domains
  excelReader.js             Reads login data from Excel
  screenshotHelper.js        Captures and organizes screenshot files
TestData/
  practiceFormData.json      Practice form test data
  sample-image.jpg           Sample form upload
playwright.config.js         Base URL, browser, timeout and reporter settings
.env                         Environment configuration
.env.example                 Environment configuration template
.gitignore                   Files excluded from Git
package.json                 Project dependencies
package-lock.json            Locked npm dependency versions
results.json                 Latest JSON test report
results.xml                  Latest JUnit test report
allure-results/              Latest raw Allure results
allure-report/               Generated Allure HTML report
playwright-report/           Generated Playwright HTML report
```

## Critical functionalities covered

1. **Home page**: title, blog section, and start-practicing navigation
2. **About page**: page heading and contact information
3. **Blog page**: article navigation, next button, and previous button
4. **Learn page**: topic navigation and Python topic link
5. **Contact page**: form fields, generated values, submission, and success message

The practice area spec currently creates Page Object instances but all practice-area test steps are commented out. The implementations remain available for activating individual scenarios.

Additional Page Object implementations are available for web tables, dynamic properties, Shadow DOM, nested frames, spinners, practice forms, browser windows, alerts, widgets, sortable and selectable items, resizable elements, context menus, and infinite scrolling. Several of these steps are commented in `tests/test/projectTest.spec.js` and can be enabled individually.

## Test data

### Practice form data

Practice form values are loaded from:

```text
TestData/practiceFormData.json
```

The sample upload file is located at:

```text
TestData/sample-image.jpg
```

Test data files can be changed without modifying the test specification.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `BASE_URL is not set` | Create `.env` and add `BASE_URL=https://www.xqa.io/` |
| `Executable doesn't exist` | Run `npx playwright install chromium` |
| Allure command is not recognized | Install Allure Commandline and open a new terminal |
| Java is not recognized | Install Java 17 or newer and open a new terminal |
| Allure report shows `Loading…` | Use `npx allure serve allure-results`, not a direct file open |
| Browser runs slowly | The configuration applies `slowMo: 1000`; remove or reduce it in `playwright.config.js` for faster runs |
| Element interaction fails | Rerun with `npx playwright test --debug` or update the relevant Page Object |

## Notes

- Advertising and analytics requests are blocked before every test by `utils/adBlock.js`.
- The test configuration currently uses Chromium in headed mode.
- Failed tests retain screenshots, videos, and traces through `playwright.config.js`.
- The custom test fixture in `fixtures/testFixtures.js` creates an additional full-page screenshot in `screenshots/failures/` when a test fails.
- Do not commit real passwords or private credentials.
- Generated folders such as `node_modules/`, `test-results/`, `playwright-report/`, `allure-results/`, and `allure-report/` should remain excluded from source control.

## Run the tests

| What you want | Command |
| --- | --- |
| Run all tests | `npx playwright test` |
| Watch the browser while tests run | `npx playwright test --headed` |
| Pick and step through tests in Playwright UI | `npx playwright test --ui` |
| Debug tests | `npx playwright test --debug` |
| Run one feature group | `npx playwright test -g "Practice Page"` |
| Open Playwright report | `npx playwright show-report` |
| Open Allure report | `npx allure serve allure-results` |
