import { test, expect } from "../../fixtures/baseTest";
//import { LoginPage } from "../pages/LoginPage";   moved to fixtures
import { users } from "../../testdata/users";

test.describe("Login Tests", () => {

    //let loginPage: LoginPage; 

    test.beforeEach( async ( { page } ) => {
        await page.goto ("/");  //baseURL is loaded from config file
         //loginPage = new LoginPage(page); moved to fixtures
    });

    test("Verify Home Page Launch", async ( { page } )  => {
            await expect(page).toHaveTitle("FAIL - Swag Labs");
        });

    for (const loginData of users) {
        test(loginData.testName, async ( { page, loginPage } )  => {            
            await loginPage.login(loginData.username, loginData.password);
            await expect(page).toHaveURL(loginData.expectedURL);  //baseURL is configured in config will get appended
           
        });
    }

    test("Verify Login",  { tag: ["@smoke", "@regression"] }, async ({ page, loginPage }) => { // Tags
    await test.step("Perform user login", async () => {// for meaningful reports
            await loginPage.login("standard_user", "secret_sauce");
        });
    await test.step("Verify successful authentication", async () => {
            await expect(page).toHaveURL("/inventory.html");
        });
    });

});
