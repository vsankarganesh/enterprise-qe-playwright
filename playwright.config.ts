import { defineConfig } from "@playwright/test";

export default defineConfig({

    // 1. Test Runner Configuration
    testDir: "./tests",
    fullyParallel: true,
    workers: 5,
    retries: 1,
    timeout: 30000,

    // 2. Reporting
    reporter: "html",

    // 3. Global Execution Configuration
    use: {
        browserName: "chromium",
        headless: true,

        baseURL: process.env.BASE_URL || "https://www.saucedemo.com",

        screenshot: "on",
        video: "on",
        trace: "retain-on-failure"
    },

    // 4. Project-Specific Configuration
    projects: [

        // Authentication Setup
        {
            name: "setup",
            testMatch: "**/setup/**/*.setup.ts"
        },

        // UI Tests - Without Pre-authentication
        {
            name: "login-tests",
            testMatch: "**/ui-tests/navigation.spec.ts"
        },

        // UI Tests - With Pre-authentication
        {
            name: "authenticated-tests",
            testMatch: "**/ui-tests/inventory.spec.ts",

            dependencies: ["setup"],

            use: {
                storageState: "playwright/.auth/user.json"
            }
        },

        // API Tests
        {
            name: "api-tests",
            testMatch: "**/api-tests/**/*.spec.ts",

            use: {
                baseURL: process.env.API_BASE_URL ||
                    "https://jsonplaceholder.typicode.com",

                extraHTTPHeaders: {
                    "Accept": "application/json"
                }
            }
        },

        // UI and API Integration Tests
        {
            name: "network-tests",
            testMatch: "**/integration-tests/**/*.spec.ts",

            use: {
                baseURL: "https://demo.playwright.dev"
            }
        }
    ]
});