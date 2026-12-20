import { defineConfig } from "@playwright/test";

const browsers = ["chromium", "firefox", "webkit"] as const;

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

        // UI Tests - will execute in all browsers specified above..
        ...browsers.flatMap((browser) => [
            {
                name: `login-tests-${browser}`,
                testMatch: "**/ui-tests/navigation.spec.ts",
                use: {
                    browserName: browser
                }
            },
            {
                name: `authenticated-tests-${browser}`,
                testMatch: [
                    "**/ui-tests/inventory.spec.ts", 
                    "**/ui-tests/cart.spec.ts"
                ],
                dependencies: ["setup"],
                use: {
                    browserName: browser,
                    storageState: "playwright/.auth/user.json"
                }
            }
        ]),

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