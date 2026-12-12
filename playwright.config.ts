import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Own port, never reused: another local project on 4321 would otherwise answer these tests.
  // Reduced motion: no mid-animation states in tests or captures. Motion itself is covered by the markup checks.
  use: { baseURL: 'http://localhost:4327', reducedMotion: 'reduce' },
  webServer: { command: 'npm run build && npm run preview -- --port 4327 --strictPort', url: 'http://localhost:4327', reuseExistingServer: false, timeout: 120_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
