import { expect, Locator, Page } from "@playwright/test";
import { CartProduct } from "../testdata/cartData";

export class CartPage {
    readonly cartLink: Locator;
    readonly badge: Locator;
    readonly cartRows: Locator;

    constructor(private readonly page: Page) {
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.badge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartRows = page.locator('[data-test="inventory-item"]');
    }

    row(product: CartProduct): Locator {
        return this.cartRows.filter({
            has: this.page.getByText(product.name, { exact: true })
        });
    }

    async expectEmpty(): Promise<void> {
        await expect(this.cartRows).toHaveCount(0);
        await expect(this.badge).toHaveCount(0);
    }

    async removeProduct(product: CartProduct): Promise<void> {
        await this.row(product)
            .getByRole("button", { name: "Remove", exact: true })
            .click();
        await expect(this.row(product)).toHaveCount(0);
    }

    async continueShopping(): Promise<void> {
        await this.page
            .getByRole("button", { name: "Continue Shopping", exact: true })
            .click();
        await expect(this.page).toHaveURL(/\/inventory\.html$/);
    }
}
