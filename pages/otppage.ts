import {Page, Locator, expect, BrowserContext } from "@playwright/test";
import { MailinatorPage } from "./mailinatorPage";
import { Loginpage } from "./loginpage";
import { URLS } from '../utils/urls';

export class OTPPage {
    readonly page: Page;
    readonly mailinatorPage: MailinatorPage;
    readonly TwoFAText: Locator;
    readonly PleaseenterthecodetoText: Locator;
    readonly Acodehasbeensentto: Locator;
    readonly otpInputs: Locator;
    readonly verifyButton: Locator;
    readonly OTPExpired: Locator;
    readonly DidntreceiveText: Locator;
    readonly ResendLink: Locator;
    readonly BackToLoginButton: Locator;
    readonly OtpLogo: Locator;
    readonly BackToLoginLink: Locator;
    readonly InvalidOTP: Locator;
    readonly Allfieldsarerequired: Locator;

    constructor(page: Page) {

        this.page = page;
        this.mailinatorPage = new MailinatorPage(page);
        this.otpInputs = page.locator("//div[@role='group' and @aria-label='One-Time Password']//input");
        this.verifyButton = page.getByRole('button', {name: 'Verify'});
        this.TwoFAText = page.getByRole('heading', { name: 'Two-Factor Authentication' });
        this.PleaseenterthecodetoText = page.getByText('Please enter the code to');
        this.Acodehasbeensentto = page.getByText('A code has been sent to');
        this.OTPExpired =  page.getByText('OTP expired. Resend now to continue.');
        this.DidntreceiveText = page.getByText('Didn\'t receive authentication');
        this.ResendLink = page.getByRole('button', { name: 'Resend' });
        this.BackToLoginButton = page.getByRole('button', { name: 'Back to Login' })
        //this.Logo = page.getByAltText('Vitel Global');
        this.OtpLogo = page.locator("//a[@href='/']//img[@alt='Vitel Global']");
        this.BackToLoginLink = page.getByRole('button', { name: 'Back to Login' });
        //this.InvalidOTP = page.getByText('Invalid OTP');
        this.InvalidOTP = page.locator('p.text-red-500')    .filter({ hasText: 'Invalid OTP' });
        this.Allfieldsarerequired = page.getByText('All fields are required');
}

//Verify Otp page UI elements
        // Verify OTP page UI elements
async verifyOTPUIPage() {
    await expect(this.TwoFAText).toBeVisible();
    await expect(this.PleaseenterthecodetoText).toBeVisible();
    await expect(this.Acodehasbeensentto).toBeVisible();
    await expect(this.BackToLoginLink).toBeVisible();

    // Verify all six OTP input fields
    await expect(this.otpInputs).toHaveCount(6);

    // Verify each OTP field is visible and enabled
    for (let i = 0; i < 6; i++) {
        await expect(this.otpInputs.nth(i)).toBeVisible();
        await expect(this.otpInputs.nth(i)).toBeEnabled();
    }

    await expect(this.verifyButton).toBeVisible();
}
//verify the navigate back link
    async navigateBackToLogin() {
        await this.BackToLoginButton.click();
    }

    //verify empty otp validation error message
    async verifyEmptyOTP() {
        await this.verifyButton.click();
        await expect(this.Allfieldsarerequired).toBeVisible();
    }


async VerifyEnteredWrongOTPErrorMsg() {

    const wrongOTP = '123456';

    for (let i = 0; i < wrongOTP.length; i++) {
        await this.otpInputs.nth(i).fill(wrongOTP[i]);
    }

    await this.verifyButton.click();

    // Verify inline error message
    await expect(this.InvalidOTP).toBeVisible();
    await expect(this.InvalidOTP).toHaveText('Invalid OTP');
}

    // Verify OTP expiry message

    async verifyOTPExpiredMsg()
    {
        await expect(this.OTPExpired).toBeVisible({ timeout: 200000});

    }

    // Verify Resend option after OTP expiry
   async verifyResendLInk() {
      await expect(this.OTPExpired).toBeVisible();
      await expect(this.ResendLink).toBeVisible({timeout: 10000});
    await expect(this.ResendLink).toBeEnabled();
}

// Click Resend option
async verifyResendLInkClickable() {
    await this.ResendLink.click();
}

  // Verify enter otp with valid otp  

  async enterOTP(otp: string) {
    if (!/^\d{6}$/.test(otp)) {
        throw new Error(`Invalid OTP format: ${otp}`);
    }

    for (let i = 0; i < otp.length; i++) {
        await this.otpInputs.nth(i).fill(otp[i]);
    }

    await this.verifyButton.click();
}

//verify the login, complete otp flow and extract otp from mailinator

async loginWithValidDataAndCompleteOTPFlow(email: string, password: string, context: BrowserContext) {
     // Step 1: Login with valid credentials
    const loginPage = new Loginpage(this.page);
    await loginPage.verifyValidUserLogin(email, password);
    // Step 2: Verify OTP screen
    await this.verifyOTPUIPage();
    // Step 3: Create a new Mailinator tab
    const mailinatorTab = await context.newPage();

    let otp: string;
    try {
        const mailinatorTab = await context.newPage();
        const mailinatorPage = new MailinatorPage(mailinatorTab);
        await mailinatorPage.navigateToMalilinator();
        await mailinatorPage.enterEmailInMailinator(email);
        // Step 6: Wait for email
        await mailinatorPage.waitForEmail();
        // Step 7: Open email
        await mailinatorPage.clickFirstEmail();
        // Step 8: Extract OTP
        otp = await mailinatorPage.getOTPFromEmail();
        expect(otp).toMatch(/^\d{6}$/);
         console.log('Extracted OTP:', otp);
    }
    
    finally {
        // Close the newly created tab
        await mailinatorTab.close();
    }

     // Step 4: Return to Vitel Global OTP page
    await this.page.bringToFront();

    // Step 5: Enter OTP
    await this.enterOTP(otp!);
}

}


