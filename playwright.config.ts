import { defineConfig } from "@playwright/test";

const port = process.env.QA_PORT || "3190";
const baseURL = "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 45000,
  use: {
    baseURL,
    channel: process.env.CHROME_CHANNEL || "chrome",
    reducedMotion: "reduce",
  },
  globalSetup: "./tests/server.ts",
});
