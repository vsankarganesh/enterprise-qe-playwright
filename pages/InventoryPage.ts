import { expect, Locator, Page } from "@playwright/test";
import { CartProduct } from "../testdata/cartData";

export class InventoryPage {
    readonly cartLink: Locator;
    readonly badge: Locator;

    constructor(private readonly page: Page) {
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.badge = page.locator('[data-test="shopping-cart-badge"]');
    }

    async goto(): Promise<void> {
        await this.page.goto("/inventory.html");
        await expect(this.page).toHaveURL(/\/inventory\.html$/);
        await expect(this.page.getByText("Products", { exact: true })).toBeVisible();
    }

    productCard(product: CartProduct): Locator {
        return this.page.locator('[data-test="inventory-item"]')
            .filter({ has: this.page.getByText(product.name, { exact: true }) });
    }

    async resetCart(): Promise<void> {
        await this.page.getByRole("button", { name: "Open Menu", exact: true }).click();
        await this.page.locator('[data-test="reset-sidebar-link"]').click();
        await this.page.getByRole("button", { name: "Close Menu", exact: true }).click();
        await expect(this.badge).toHaveCount(0);
    }

    async addProduct(product: CartProduct): Promise<void> {
        await this.productCard(product)
            .getByRole("button", { name: "Add to cart", exact: true })
            .click();
        await expect(
            this.productCard(product).getByRole("button", { name: "Remove", exact: true })
        ).toBeVisible();
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
        await expect(this.page).toHaveURL(/\/cart\.html$/);
    }
}
