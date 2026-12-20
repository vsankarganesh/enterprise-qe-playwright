import { test, expect } from "../../fixtures/baseTest";
import { cartProducts } from "../../testdata/cartData";

test.describe("QE-4 Shopping Cart Management", () => {
    test.use({ storageState: "playwright/.auth/user.json" });

    test.beforeEach(async ({ inventoryPage, cartPage }) => {
        await inventoryPage.goto();
        await inventoryPage.resetCart();
        await inventoryPage.openCart();
        await cartPage.expectEmpty();
        await cartPage.continueShopping();
    });

    test("QE4-CART-001: Add one product and verify cart details", async ({ inventoryPage, cartPage, page }) => {
        const product = cartProducts.P1;

        await expect(inventoryPage.productCard(product).getByText(product.name, { exact: true })).toBeVisible();
        await expect(inventoryPage.productCard(product).getByText(product.price, { exact: true })).toBeVisible();
        await expect(inventoryPage.productCard(product).getByRole("button", { name: "Add to cart", exact: true })).toBeVisible();

        await inventoryPage.addProduct(product);
        await expect(inventoryPage.badge).toHaveText("1");

        await inventoryPage.openCart();
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
        await expect(cartPage.row(product).getByText(product.name, { exact: true })).toBeVisible();
        await expect(cartPage.row(product).getByText(product.price, { exact: true })).toBeVisible();
        await expect(cartPage.row(product).locator('[data-test="item-quantity"]')).toHaveText("1");
    });

    test("QE4-CART-002: Add multiple different products", async ({ inventoryPage, cartPage, page }) => {
        for (const product of [cartProducts.P1, cartProducts.P2, cartProducts.P3]) {
            await inventoryPage.addProduct(product);
        }

        await expect(inventoryPage.badge).toHaveText("3");

        await inventoryPage.openCart();
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(3);
        for (const product of [cartProducts.P1, cartProducts.P2, cartProducts.P3]) {
            await expect(cartPage.row(product)).toHaveCount(1);
            await expect(cartPage.row(product).getByText(product.name, { exact: true })).toBeVisible();
            await expect(cartPage.row(product).getByText(product.price, { exact: true })).toBeVisible();
            await expect(cartPage.row(product).locator('[data-test="item-quantity"]')).toHaveText("1");
        }
    });

    test("QE4-CART-003: Remove one product and update cart state", async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addProduct(cartProducts.P1);
        await inventoryPage.addProduct(cartProducts.P2);
        await expect(inventoryPage.badge).toHaveText("2");

        await inventoryPage.openCart();
        await expect(cartPage.row(cartProducts.P1)).toHaveCount(1);
        await expect(cartPage.row(cartProducts.P2)).toHaveCount(1);
        await expect(cartPage.row(cartProducts.P1).locator('[data-test="item-quantity"]')).toHaveText("1");
        await expect(cartPage.row(cartProducts.P2).locator('[data-test="item-quantity"]')).toHaveText("1");

        await cartPage.removeProduct(cartProducts.P1);
        await expect(cartPage.row(cartProducts.P2)).toHaveCount(1);
        await expect(cartPage.row(cartProducts.P2).getByText(cartProducts.P2.price, { exact: true })).toBeVisible();
        await expect(cartPage.row(cartProducts.P2).locator('[data-test="item-quantity"]')).toHaveText("1");
        await expect(cartPage.badge).toHaveText("1");

        await cartPage.continueShopping();
        await expect(inventoryPage.productCard(cartProducts.P1).getByRole("button", { name: "Add to cart", exact: true })).toBeVisible();
        await expect(inventoryPage.productCard(cartProducts.P2).getByRole("button", { name: "Remove", exact: true })).toBeVisible();
        await expect(inventoryPage.badge).toHaveText("1");
    });

    test("QE4-CART-004: Remove all products and verify empty cart", async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addProduct(cartProducts.P1);
        await inventoryPage.addProduct(cartProducts.P2);
        await expect(inventoryPage.badge).toHaveText("2");

        await inventoryPage.openCart();
        await expect(cartPage.row(cartProducts.P1).locator('[data-test="item-quantity"]')).toHaveText("1");
        await expect(cartPage.row(cartProducts.P2).locator('[data-test="item-quantity"]')).toHaveText("1");

        await cartPage.removeProduct(cartProducts.P1);
        await expect(cartPage.row(cartProducts.P2)).toHaveCount(1);
        await expect(cartPage.badge).toHaveText("1");

        await cartPage.removeProduct(cartProducts.P2);
        await cartPage.expectEmpty();
        await expect(cartPage.cartLink).toHaveAccessibleName("Cart, empty");

        await cartPage.continueShopping();
        await expect(inventoryPage.productCard(cartProducts.P1).getByRole("button", { name: "Add to cart", exact: true })).toBeVisible();
        await expect(inventoryPage.productCard(cartProducts.P2).getByRole("button", { name: "Add to cart", exact: true })).toBeVisible();

        await inventoryPage.openCart();
        await cartPage.expectEmpty();
    });
});
