import { defineConfig } from '@playwright/test'

const appOrigin = 'http://127.0.0.1:4173'
const apiOrigin = 'http://127.0.0.1:3032'

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: appOrigin,
    // PLAYWRIGHT_CHANNEL=chrome uses a locally installed Chrome without a browser download.
    channel: process.env.PLAYWRIGHT_CHANNEL === 'chrome' ? 'chrome' : undefined,
  },
  webServer: [
    {
      command: 'npm run mock:api',
      env: { MOCK_API_PORT: '3032', MOCK_API_SCENARIO: 'success' },
      url: `${apiOrigin}/cafes`,
      reuseExistingServer: false,
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
      env: { DEV_API_TARGET: apiOrigin, VITE_API_BASE_URL: '/api' },
      url: appOrigin,
      reuseExistingServer: false,
    },
  ],
})
