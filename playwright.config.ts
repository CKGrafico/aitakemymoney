import { defineConfig } from "@playwright/test";

const PORT = 3188;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "e2e",
  use: { baseURL, channel: "chrome" },
  webServer: { command: `pnpm start -p ${PORT}`, url: baseURL },
});
