import { Page, Locator } from '@playwright/test'

export class InventoryPage {
    readonly page: Page;
    readonly inventoryItems: Locator;
    readonly addToCartButtons: Locator;
    readonly removeButtons: Locator;
    readonly shoppingCartLink: Locator;
    readonly menuButton: Locator;
    readonly sortButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryItems = page.locator('.inventory_item');
        this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
        this.removeButtons = page.getByRole('button', { name: 'Remove' });
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
        this.menuButton = page.getByRole('button', { name: 'Open Menu' });
        this.sortButton = page.locator('.product_sort_container');
    }

    async goto() {
        await this.page.goto('/inventory.html');
    }

    async addItemToCart(index: number) {
        await this.addToCartButtons.nth(index).click();
    }

    async removeItemFromCart(index: number) {
        await this.removeButtons.nth(index).click();
    }

    async goToCart() {
        await this.shoppingCartLink.click();
    }
    
    async openMenu(){
        await this.menuButton.click();
    }

    async sortBy(option: string) {
        await this.sortButton.selectOption(option);
    }
}