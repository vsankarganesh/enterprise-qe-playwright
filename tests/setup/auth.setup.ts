import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test("Save authentication state", async ({ page }) => {

    await page.goto("/");

    const loginPage = new LoginPage(page);

    await loginPage.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL("/inventory.html");

    await page.context().storageState({path: "playwright/.auth/user.json"});

});