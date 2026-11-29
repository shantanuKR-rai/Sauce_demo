import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly cartLink: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;
    readonly confirmation: Locator;
    readonly subtotal: Locator;
    readonly total: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.locator('.shopping_cart_link');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
        this.finishButton = page.getByRole('button', { name: 'Finish', exact: true });
        this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
        this.errorMessage = page.locator('[data-test="error"]');
        this.confirmation = page.locator('.complete-header');
        this.subtotal = page.locator('.summary_subtotal_label');
        this.total = page.locator('.summary_total_label');
    }

    async fillCustomerDetails(firstName: string, lastName: string, postalCode: string) {
        await this.page.getByPlaceholder('First Name').fill(firstName);
        await this.page.getByPlaceholder('Last Name').fill(lastName);
        await this.page.getByPlaceholder('Zip/Postal Code').fill(postalCode);
    }
}
