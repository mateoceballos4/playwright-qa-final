import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory Tests', () => {
    
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.loginWith('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('/inventory.html');
    });

    test('3. add products to cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addItemToCart(0);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await inventoryPage.addItemToCart(1);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    });

    test('4. remove products from cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addItemToCart(0);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await inventoryPage.removeItemFromCart(0);
        await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
    });
});
