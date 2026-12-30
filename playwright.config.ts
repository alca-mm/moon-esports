import { defineConfig, devices } from '@playwright/test';

/**
 * E2E smoke configuration for the GitHub-Pages SPA.
 *
 * The app is served under the GitHub-Pages basename `/moon-esports/`, so the
 * webServer builds the production bundle and serves it with `vite preview`
 * (which honours `base: '/moon-esports/'` from vite.config.ts). Specs use
 * absolute paths that include the basename, e.g. `page.goto('/moon-esports/')`.
 *
 * Chromium, Firefox and WebKit, plus a phone each for Chromium and WebKit.
 * One browser only: `npm run test:e2e -- --project=chromium`
 */
const PORT = 4173;
const HOST = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  // Without a graphics card, WebKit draws the sky with only a few frames a second.
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL: HOST,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
    { name: 'mobile-chromium', use: devices['Pixel 7'] },
    { name: 'mobile-webkit', use: devices['iPhone 15'] },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: `${HOST}/moon-esports/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
