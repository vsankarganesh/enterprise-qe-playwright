import { test, expect } from "@playwright/test";

test("Verify Browser API Response", async ({ page }) => {

    // Register the listener
    const responsePromise = page.waitForResponse("**/api/v1/fruits");

    // Trigger the API call through browser navigation
    await page.goto("https://demo.playwright.dev/api-mocking/");

    // Wait for the API response
    const response = await responsePromise;

    // Validate the response
    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);

    expect(body.length).toBeGreaterThan(0);
});

// Method	            Calls real API?	    Delivers response to browser?
// route.continue()	    Yes	                Yes, normal response
// route.fetch()	    Yes	                No
// route.fulfill()	    No	                Yes, supplied response
// route.abort()	    No	                No, cancels the request

test("Verify Mocked API Response", async ({ page }) => {

    await page.route("**/api/v1/fruits", async (route) => {

        await route.fulfill({
            status: 200,
            json: [
                { id: 101, name: "Sankar Special Mango" },
                { id: 102, name: "Chennai Margazhi Apple" }
            ]
        });
    });

    await page.goto("https://demo.playwright.dev/api-mocking/");

    await expect(page.getByText("Sankar Special Mango")).toBeVisible();

    await expect(page.getByText("Chennai Margazhi Apple")).toBeVisible();
});

test("Verify Modified API Response", async ({ page }) => {

    await page.route("**/api/v1/fruits", async (route) => {

        const response = await route.fetch();

        const fruits = await response.json();

        fruits.push({ id: 999, name: "Sankar Mango" });

        await route.fulfill({
            response: response,
            json: fruits
        });

    });

    await page.goto("https://demo.playwright.dev/api-mocking/");

    await expect(page.getByText("Sankar Mango")).toBeVisible();
});

test("Verify 500 ERROR API Response", async ({ page }) => {

    await page.route("**/api/v1/fruits", async (route) => {


       await route.fulfill({
         status: 500,
        json: {
            error: "Internal Server Error"
         }
     });

    });

    const responsePromise = page.waitForResponse("**/api/v1/fruits");
    await page.goto("https://demo.playwright.dev/api-mocking/");
    const response = await responsePromise;
    expect(response.status()).toBe(500);
    const body = await response.json();
    expect(body.error).toBe("Internal Server Error");

    });