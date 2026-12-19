import { test, expect } from "../../fixtures/baseTest";

//test.use({ storageState: "playwright/.auth/user.json" }); // moved to config

test("Inventory Test", async ( {page, loginPage} ) => {
    
    await page.goto("/inventory.html");
    await expect(page).toHaveURL("/inventory.html");
    await expect(page.getByText("Products", { exact: true })).toBeVisible();

});
