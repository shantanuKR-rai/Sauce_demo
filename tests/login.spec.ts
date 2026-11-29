import { expect } from '@playwright/test';
import { test } from '../fixtures/fixture';
import cred from '../test-data/cred.json'
test.describe('Login Tests', () => {
    test('Valid Login', async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.login(cred.ValidData.username, cred.ValidData.password);
        await expect(loginPage.page).toHaveURL(/inventory.html/);
    })
    test('Invalid Login', async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.login(cred.InvalidData.username, cred.InvalidData.password);
        await expect(loginPage.page.locator('[data-test="error"]')).toBeVisible();
    })
})