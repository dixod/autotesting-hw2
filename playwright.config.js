const { defineConfig, devices } = require('@playwright/test');

const viewportWidth = Number(process.env.VIEWPORT_WIDTH) || 1920;
const viewportHeight = Number(process.env.VIEWPORT_HEIGHT) || 1080;
const workers = Number(process.env.workers) || 4;
const runThis = process.env.runThis;

module.exports = defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers,
  grep: runThis ? new RegExp(runThis, 'i') : undefined,
  reporter: [
    ['html', { outputFolder: 'reports' }],
    ['list']
  ],
  use: {
    baseURL: 'https://demoqa.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    screenshotDir: 'screenshots',
  },
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: viewportWidth, height: viewportHeight }
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        viewport: { width: viewportWidth, height: viewportHeight }
      },
    },
  ],
  timeout: 30000,
  globalTimeout: 600000,
  expect: {
    timeout: 5000,
  },
});
