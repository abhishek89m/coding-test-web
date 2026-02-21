import { defineConfig } from "@playwright/test";

const configuredPort = Number(process.env.PLAYWRIGHT_PORT);
const port = Number.isInteger(configuredPort) && configuredPort > 0 ? configuredPort : 4173;
const serverMode = process.env.PLAYWRIGHT_SERVER_MODE === "prod" ? "prod" : "dev";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "on-first-retry",
  },
  webServer: {
    command:
      serverMode === "prod"
        ? `npm run start -- -H 127.0.0.1 -p ${port}`
        : `npm run dev -- -H 127.0.0.1 -p ${port}`,
    env: {
      ...process.env,
      E2E_ENABLE_ERROR_BOUNDARY_TEST: "1",
    },
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 120000,
  },
});
