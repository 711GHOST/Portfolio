import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: {
    baseURL: "http://127.0.0.1:3196",
    reducedMotion: "reduce",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3196",
    url: "http://127.0.0.1:3196",
    reuseExistingServer: !process.env.CI,
  },
});
