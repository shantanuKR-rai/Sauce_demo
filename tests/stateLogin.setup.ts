import { expect } from '@playwright/test';
import { test } from '../fixtures/fixture';
import cred from '../test-data/cred.json'
test('Storage State Login', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.login(cred.ValidData.username, cred.ValidData.password)
    await page.context().storageState({ path: '../.auth/auth.json' });
    

})