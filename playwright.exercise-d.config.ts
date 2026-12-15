import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/exercise-d',
  testMatch: '**/*.spec.ts',
  outputDir: 'test-results/exercise-d/run',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  reporter: 'list',
  use: {
    baseURL: 'https://automationexercise.com',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
