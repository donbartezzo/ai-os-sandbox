import { workspaceRoot } from '@nx/devkit';
import { nxE2EPreset } from '@nx/playwright/preset';
import { defineConfig, devices } from '@playwright/test';

const apiPort = process.env['API_PORT'] ?? '3000';
const webPort = process.env['WEB_PORT'] ?? '4200';

export default defineConfig({
  ...nxE2EPreset(import.meta.dirname, { testDir: './src' }),
  use: { baseURL: `http://localhost:${webPort}`, trace: 'on-first-retry' },
  webServer: [
    {
      command: 'pnpm exec nx run api:serve',
      url: `http://127.0.0.1:${apiPort}/api/tasks`,
      reuseExistingServer: !process.env['CI'],
      cwd: workspaceRoot,
    },
    {
      command: `pnpm exec nx run web:serve --port=${webPort}`,
      url: `http://localhost:${webPort}`,
      reuseExistingServer: !process.env['CI'],
      cwd: workspaceRoot,
    },
  ],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
