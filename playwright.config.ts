import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3141";
const engine = process.env.TEST_BROWSER;
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL,
    ...(engine === "firefox" || engine === "webkit"
      ? { browserName: engine }
      : { browserName: "chromium" as const, channel: process.env.BROWSER_CHANNEL || "chrome" }),
  },
  webServer: {
    command: "npm run start -- --port 3141",
    url: baseURL,
    reuseExistingServer: false,
  },
  workers: 2,
  timeout: 45_000,
});
