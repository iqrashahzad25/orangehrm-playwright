# OrangeHRM – Playwright Automation Framework (Testing Project, Phase 2)

Automated regression suite for the **OrangeHRM open-source demo**
(https://opensource-demo.orangehrmlive.com/) covering all 25 manual test cases from
`test-cases/OrangeHRM_TestCases.xlsx` (10 Positive, 10 Negative, 5 BVA).

## 1. Tool used
- **Playwright Test** (`@playwright/test`) with **TypeScript**
- Page Object Model + custom fixtures
- Custom reporter (`utils/excelReporter.ts`) that writes **Actual Result, Status and Remarks** back into Excel
- `exceljs` for reading/writing the Excel file

## 2. Prerequisites
- Node.js **18 or newer** (https://nodejs.org) – check with `node -v`
- VS Code (recommended extensions: *Playwright Test for VS Code*)
- Internet access (tests run against the public demo site)

## 3. Setup
```bash
npm install
npx playwright install chromium
```

## 4. How to run
```bash
npm test                 # run all 25 tests (headless) + generate reports + update Excel
npm run test:headed      # watch the browser
npm run test:ui          # Playwright UI mode
npm run test:auth        # only login/logout/forgot-password tests
npm run test:pim         # only PIM tests (incl. BVA)
npm run test:admin       # only Admin tests
npx playwright test -g "TC_01"   # a single test case by ID
npm run report           # open the HTML report
```

## 5. Outputs
| Output | Location |
|---|---|
| HTML report (screenshots, video, trace for failures) | `reports/html/index.html` |
| JSON results | `reports/results.json` |
| **Excel with Actual Result / Status / Remarks filled** | `test-cases/OrangeHRM_TestCases_Executed.xlsx` |

> Close the Excel file before running – otherwise it cannot be updated.

## 6. Folder structure
```
├── config/        env.config.ts – base URL, credentials, routes (override via env vars)
├── pages/         Page Object Model – locators + page actions (Login, Dashboard, PIM, Admin ...)
├── fixtures/      test-fixtures.ts – injects page objects and an "adminLoggedIn" precondition
├── test-data/     JSON data files (credentials, employees, BVA values, expected messages)
├── tests/         Test specs grouped by feature: auth, dashboard, navigation, pim, admin
├── utils/         helpers.ts, dataLoader.ts, excelReporter.ts (writes results to Excel)
├── reports/       HTML + JSON execution reports and failure artifacts
├── test-cases/    Source Excel (Phase 1) and the executed Excel (Phase 2)
└── playwright.config.ts   Global settings, browser, timeouts, reporters
```

## 7. Test-case mapping
Each `test('TC_xx_...')` title equals the **Test Case ID** in Excel, which is how the reporter
finds the correct row. Tests are grouped as:

| File | Test cases |
|---|---|
| tests/auth/login.spec.ts | TC_01, TC_11 – TC_17 |
| tests/auth/logout.spec.ts | TC_02 |
| tests/auth/forgotPassword.spec.ts | TC_03, TC_18 |
| tests/dashboard/dashboard.spec.ts | TC_04 |
| tests/navigation/sidebar.spec.ts | TC_05, TC_06 |
| tests/pim/addEmployee.spec.ts | TC_07, TC_10, TC_19 |
| tests/pim/addEmployeeBva.spec.ts | TC_21 – TC_25 |
| tests/admin/userSearch.spec.ts | TC_08, TC_20 |
| tests/admin/jobTitle.spec.ts | TC_09 |

## 8. Notes
- The demo site is shared and resets periodically; data that must be unique (job title,
  login username) gets a numeric suffix, and `retries: 1` is configured for flaky network.
- Credentials are the public demo ones (`Admin / admin123`).
