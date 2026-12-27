import { defineConfig, devices } from "@playwright/test";

const frontendPort = process.env.PLAYWRIGHT_FRONTEND_PORT ?? "3000";
const backendPort = process.env.PLAYWRIGHT_BACKEND_PORT ?? "8000";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: `http://127.0.0.1:${frontendPort}`, trace: "retain-on-failure", ...devices["Desktop Chrome"] },
  webServer: [
    {
      command: `cd ../backend && .venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port ${backendPort}`,
      url: `http://127.0.0.1:${backendPort}/api/v1/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 30_000,
      env: { CORS_ORIGINS: `http://localhost:${frontendPort},http://127.0.0.1:${frontendPort}`, ENVIRONMENT: "test" },
    },
    {
      command: `pnpm exec next dev --webpack --hostname 127.0.0.1 --port ${frontendPort}`,
      url: `http://127.0.0.1:${frontendPort}`,
      reuseExistingServer: !process.env.CI,
      timeout: 90_000,
      env: { NEXT_PUBLIC_API_BASE_URL: `http://127.0.0.1:${backendPort}/api/v1`, ...(process.env.PLAYWRIGHT_FRONTEND_PORT ? { NEXT_DIST_DIR: ".next-e2e" } : {}) },
    },
  ],
});
