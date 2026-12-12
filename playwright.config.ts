import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Own port, never reused: another local project on 4321 would otherwise answer these tests.
  use: { baseURL: 'http://localhost:4327' },
  webServer: { command: 'npm run build && npm run preview -- --port 4327 --strictPort', url: 'http://localhost:4327', reuseExistingServer: false, timeout: 120_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
