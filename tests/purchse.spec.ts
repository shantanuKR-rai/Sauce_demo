import { test, expect } from '../fixtures/fixture';
import cred from '../test-data/cred.json';

test.describe('Purchase tests', () => {
    test.beforeEach(async ({ loginPage, productsPage, checkoutPage }) => {
        await loginPage.navigate();
        await loginPage.login(cred.ValidData.username, cred.ValidData.password);
        await productsPage.productList.filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'Add to cart' }).click();
        await checkoutPage.cartLink.click();
        await expect(checkoutPage.cartItems).toHaveCount(1);
        await expect(checkoutPage.cartItems).toContainText('Sauce Labs Backpack');
    });

    test('Purchase a single product', async ({ productsPage, checkoutPage }) => {
        await checkoutPage.checkoutButton.click();
        await checkoutPage.fillCustomerDetails('John', 'Smith', '560001');
        await checkoutPage.continueButton.click();
        await expect(checkoutPage.cartItems).toHaveCount(1);
        await expect(checkoutPage.cartItems).toContainText('Sauce Labs Backpack');
        await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');
        await expect(checkoutPage.total).toHaveText('Total: $32.39');
        await checkoutPage.finishButton.click();
        await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
        await expect(productsPage.cartBadge).toHaveCount(0);
    });

    test('Purchase multiple products', async ({ productsPage, checkoutPage }) => {
        await checkoutPage.page.getByRole('button', { name: 'Continue Shopping' }).click();
        await productsPage.productList.filter({ hasText: 'Sauce Labs Bike Light' }).getByRole('button', { name: 'Add to cart' }).click();
        await expect(productsPage.cartBadge).toHaveText('2');
        await checkoutPage.cartLink.click();
        await expect(checkoutPage.cartItems).toHaveCount(2);
        await expect(checkoutPage.cartItems.nth(1)).toContainText('Sauce Labs Bike Light');
        await checkoutPage.checkoutButton.click();
        await checkoutPage.fillCustomerDetails('John', 'Smith', '560001');
        await checkoutPage.continueButton.click();
        await expect(checkoutPage.cartItems).toHaveCount(2);
        await expect(checkoutPage.subtotal).toHaveText('Item total: $39.98');
        await expect(checkoutPage.total).toHaveText('Total: $43.18');
        await checkoutPage.finishButton.click();
        await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
        await expect(productsPage.cartBadge).toHaveCount(0);
    });

    test('Remove a product and purchase the remaining product', async ({ productsPage, checkoutPage }) => {
        await checkoutPage.page.getByRole('button', { name: 'Continue Shopping' }).click();
        await productsPage.productList.filter({ hasText: 'Sauce Labs Bike Light' }).getByRole('button', { name: 'Add to cart' }).click();
        await checkoutPage.cartLink.click();
        await checkoutPage.cartItems.filter({ hasText: 'Sauce Labs Bike Light' }).getByRole('button', { name: 'Remove' }).click();
        await expect(productsPage.cartBadge).toHaveText('1');
        await expect(checkoutPage.cartItems).toHaveCount(1);
        await expect(checkoutPage.cartItems).toContainText('Sauce Labs Backpack');
        await checkoutPage.checkoutButton.click();
        await checkoutPage.fillCustomerDetails('John', 'Smith', '560001');
        await checkoutPage.continueButton.click();
        await expect(checkoutPage.cartItems).toHaveCount(1);
        await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99');
        await checkoutPage.finishButton.click();
        await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
    });

    test('Cancel checkout and keep the product in the cart', async ({ productsPage, checkoutPage }) => {
        await checkoutPage.checkoutButton.click();
        await checkoutPage.cancelButton.click();
        await expect(checkoutPage.page).toHaveURL(/\/cart.html$/);
        await expect(checkoutPage.cartItems).toHaveCount(1);
        await expect(checkoutPage.cartItems).toContainText('Sauce Labs Backpack');
        await expect(productsPage.cartBadge).toHaveText('1');
    });

    test('First name is required', async ({ checkoutPage }) => {
        await checkoutPage.checkoutButton.click();
        await checkoutPage.fillCustomerDetails('', 'Smith', '560001');
        await checkoutPage.continueButton.click();
        await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
        await expect(checkoutPage.page).toHaveURL(/\/checkout-step-one.html$/);
    });

    test('Last name is required', async ({ checkoutPage }) => {
        await checkoutPage.checkoutButton.click();
        await checkoutPage.fillCustomerDetails('John', '', '560001');
        await checkoutPage.continueButton.click();
        await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required');
        await expect(checkoutPage.page).toHaveURL(/\/checkout-step-one.html$/);
    });

    test('Postal code is required', async ({ checkoutPage }) => {
        await checkoutPage.checkoutButton.click();
        await checkoutPage.fillCustomerDetails('John', 'Smith', '');
        await checkoutPage.continueButton.click();
        await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
        await expect(checkoutPage.page).toHaveURL(/\/checkout-step-one.html$/);
    });
});
