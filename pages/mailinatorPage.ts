import { Page, Locator, expect} from "@playwright/test";
import { URLS } from "../utils/urls";
import { Loginpage } from "./loginpage";
import loginData from "../test_data/loginData.json";

export class MailinatorPage {
    readonly Page: Page;
    readonly searchInput: Locator;
    readonly goButton: Locator;
    readonly emailRows: Locator

    constructor (page: Page) {
        this.Page = page;
        this.searchInput = page.getByRole('textbox', { name: 'Enter public inbox' });
        this.goButton = page.getByRole('button', { name: 'GO' });
        this.emailRows = page.getByRole('cell', { name: 'Vitel Global' });
    }

    // Navigate to Mailinator

    async navigateToMalilinator () {
        await this.Page.goto(URLS.mailinatorURL);
    }

    // Search registered email

    async enterEmailInMailinator(email: string) {
        const inboxName = email.split('@')[0];
        await this.navigateToMalilinator();
        await this.searchInput.fill(inboxName);
        await this.goButton.click();
    }

    // Wait for email

    async waitForEmail() {
        await expect(this.emailRows.first()).toBeVisible();
    }

    // Click first email

    async clickFirstEmail() {
        await this.emailRows.first().click();
    }

    // Extract OTP from email
    async getOTPFromEmail(): Promise<string> {

        await this.Page.waitForTimeout(1500);

        for (const frame of this.Page.frames()) {

            const emailText = await frame.locator('body')
                .innerText()
                .catch(() => '');

            const match = emailText.match(
                /(?:OTP|verification code|one-time password)[^\d]{0,30}(\d{6})/i
            );

            if (match) {
                return match[1];
            }
        }

        throw new Error('OTP not found in Mailinator email');
    }
}