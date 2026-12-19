import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

interface PageFixtures {
    loginPage: LoginPage;
    //adminPage: AdminPage;
}

export const test = base.extend<PageFixtures>({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
    // adminPage: async ({ page }, use) => {
    //     await use(new AdminPage(page));
    // }
});

export { expect };