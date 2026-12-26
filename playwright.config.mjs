import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
    testDir: "tests/e2e",
    // Halaman pertama di npm run dev dikompilasi dulu, jadi batasnya dilonggarkan.
    timeout: 90000,
    expect: { timeout: 20000 },
    use: {
        baseURL: "http://localhost:3000",
        ...devices["Desktop Chrome"],
        trace: "retain-on-failure"
    },
    webServer: {
        command: "npm run dev",
        url: "http://localhost:3000",
        reuseExistingServer: true,
        timeout: 120000
    },
});