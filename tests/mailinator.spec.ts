
import { test, expect } from '@playwright/test';
import { MailinatorPage } from '../pages/mailinatorPage';
import loginData from '../test_data/loginData.json';

test.describe('Mailinator Email Tests', () => {

    test('Verify Vitel Global OTP email and extract OTP', async ({ page }) => {

        const mailinatorPage = new MailinatorPage(page);

        // Step 1: Open Mailinator inbox
        await mailinatorPage.enterEmailInMailinator(loginData.valid_user.email);

        // Step 2: Verify Mailinator inbox is displayed
        await expect(page).toHaveURL(/mailinator/);

        // Step 3: Wait for the email to arrive
        await mailinatorPage.waitForEmail();

        // Step 3: Open latest Vitel Global email
        await mailinatorPage.clickFirstEmail();

        // Step 4: Extract OTP from email
        const otp = await mailinatorPage.getOTPFromEmail();

        // Step 5: Verify extracted OTP format
        expect(otp).toMatch(/^\d{6}$/);

        console.log('OTP extracted successfully');
    });

});
