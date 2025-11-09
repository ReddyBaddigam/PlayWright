// @ts-check
import { defineConfig, devices } from '@playwright/test';


  export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // ✅ Allure reporter setup
  reporter: [
    ['line'],
    ['allure-playwright', { outputFolder: 'my-allure-results' }]
  ],

  // ✅ Add a comma ↑ here to separate sections
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    retries: 1,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
