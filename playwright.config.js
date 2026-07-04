// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'https://dummyjson.com',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'api',
      testMatch: /.*\.api\.spec\.js/,
    },
    {
      name: 'chromium',
      testMatch: /.*\.ui\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://practicetestautomation.com',
      },
    },
  ],
});
