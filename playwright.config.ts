import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  use: { channel: 'chrome', baseURL: 'http://localhost:4329' },
  webServer: { command: 'npx astro preview --port 4329', url: 'http://localhost:4329', reuseExistingServer: true },
});
