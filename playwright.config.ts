import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env.config';

export default defineConfig({
  testDir: './tests',
  outputDir: './reports/test-artifacts',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: 1,
  workers: 2, // the public demo is shared; keep parallelism low
  fullyParallel: false,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    [
      './utils/excelReporter.ts',
      {
        input: 'test-cases/OrangeHRM_TestCases.xlsx',
        output: 'test-cases/OrangeHRM_TestCases_Executed.xlsx',
      },
    ],
  ],
  use: {
    baseURL: env.baseURL,
    headless: true,
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    viewport: { width: 1366, height: 768 },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
