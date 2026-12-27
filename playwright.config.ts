import { defineConfig, devices } from "@playwright/test";

const PORT = 5199;

export default defineConfig({
    testDir: "test/e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    reporter: [ [ "list" ], [ "html", { open: "never" } ] ],
    use: {
        baseURL: `http://localhost:${ PORT }`,
        trace: "retain-on-failure",
    },
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    ],
    webServer: {
        command: `pnpm exec vite playground --port ${ PORT } --strictPort`,
        url: `http://localhost:${ PORT }`,
        reuseExistingServer: !process.env.CI,
    },
});
