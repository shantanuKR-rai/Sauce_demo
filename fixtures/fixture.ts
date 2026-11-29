import{test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/Products';
import { CheckoutPage } from '../pages/CheckoutPage';
    type MyFixtures = {
        loginPage: LoginPage;
        productsPage: InventoryPage;
        checkoutPage: CheckoutPage;};

        export const test = baseTest.extend<MyFixtures>({
            loginPage: async ({ page }, use) => {
                const loginPage = new LoginPage(page);
                await use(loginPage);
            },
            productsPage: async ({ page }, use) => {
                const productsPage = new InventoryPage(page);
                await use(productsPage);
            },
            checkoutPage: async ({ page }, use) => {
                const checkoutPage = new CheckoutPage(page);
                await use(checkoutPage);
            }
        })

export { expect } from '@playwright/test';
