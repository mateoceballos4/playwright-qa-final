import { Page, Locator } from '@playwright/test'

export class CartPage {
    readonly page: Page;
    readonly cartItems: Locator
    readonly removeButtons: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.removeButtons = page.getByRole('button', { name: 'Remove' });
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    }

    async goto() {
        await this.page.goto('/cart.html');
    }

    async removeItemFromCart(index: number) {
        await this.removeButtons.nth(index).click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}