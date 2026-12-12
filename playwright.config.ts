import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://127.0.0.1:${PORT}`;
// Use an installed Chrome when available (PW_CHANNEL=chrome); otherwise Playwright's Chromium.
const channel = process.env.PW_CHANNEL || undefined;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? "github" : "list",
  globalTeardown: "./tests/e2e/global-teardown.ts",
  use: { baseURL, trace: "retain-on-failure", channel },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel },
      testIgnore: /mobile\.spec\.ts/,
    },
    { name: "mobile", use: { ...devices["Pixel 7"], channel }, testMatch: /mobile\.spec\.ts/ },
  ],
  webServer: {
    command: `node scripts/e2e-fixtures.mjs setup && next build && next start -p ${PORT}`,
    url: `${baseURL}/api/health`,
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
    env: {
      NEXT_PUBLIC_SITE_URL: baseURL,
      NEXT_PUBLIC_CONTACT_EMAIL: "omar@example.com",
      CONTACT_FORM_ENABLED: "true",
      RESEND_API_KEY: "test-key-not-used",
      CONTACT_TO_EMAIL: "omar@example.com",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
});
