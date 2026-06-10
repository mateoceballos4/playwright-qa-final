import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Tests', () => {

   test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.loginWith('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('/inventory.html');
        const inventoryPage = new InventoryPage(page);
        await inventoryPage.addItemToCart(0);
        await inventoryPage.addItemToCart(1);
        await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
        await inventoryPage.goToCart();
        await expect(page).toHaveURL('/cart.html');
        const cartPage = new CartPage(page);
        await cartPage.checkout();
    });

    test('5. fill checkout information and continue', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);
        await expect(page).toHaveURL('/checkout-step-one.html');
        await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
        await checkoutPage.continue();
        await expect(page).toHaveURL('/checkout-step-two.html');
        await checkoutPage.finish();
        await expect(page).toHaveURL('/checkout-complete.html');
    });
});