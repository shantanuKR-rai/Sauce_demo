import { test, expect } from '../fixtures/fixture';
import cred from '../test-data/cred.json';

test('Inventory page displays exactly six products', async ({ loginPage, productsPage }) => {
    await loginPage.navigate();
    await loginPage.login(cred.ValidData.username, cred.ValidData.password);
    await expect(productsPage.productList).toHaveCount(6);
});

test('Inventory page displays all six products visibly', async ({ loginPage, productsPage }) => {
    await loginPage.navigate();
    await loginPage.login(cred.ValidData.username, cred.ValidData.password);
    await expect(productsPage.productList.nth(0)).toBeVisible();
    await expect(productsPage.productList.nth(1)).toBeVisible();
    await expect(productsPage.productList.nth(2)).toBeVisible();
    await expect(productsPage.productList.nth(3)).toBeVisible();
    await expect(productsPage.productList.nth(4)).toBeVisible();
    await expect(productsPage.productList.nth(5)).toBeVisible();
});
