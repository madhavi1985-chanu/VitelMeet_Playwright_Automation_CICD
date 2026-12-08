import { Page, Locator, expect } from '@playwright/test';
import { URLS } from '../utils/urls';

export class ForgotPasswordPage {
    readonly page: Page;
    readonly forgotPasswordLink: Locator;
    readonly joinMeetingButton: Locator;
    readonly forgotPasswordText: Locator;
    readonly backToLoginButton: Locator;
    readonly forgotPasswordvitelLogo: Locator;
    readonly forgotPasswordSignUpLink: Locator;
    readonly emailInput: Locator;
    readonly submitButton: Locator;
    readonly emailText: Locator;
    readonly welcomeText: Locator;


    constructor(page: Page) {
    this.page = page;
    this.emailText = page.getByLabel('Email Address');
    this.forgotPasswordLink = page.locator('text=Forgot Password');
    this.emailInput = page.locator('#email');
    //this.noAccountText =  page.locator('input[placeholder="Password"]');
    this.welcomeText = page.locator('h1.text-3xl.font-bold');
    this.joinMeetingButton = page.getByRole('button', {name: 'Join Meeting'});
    this.forgotPasswordText = page.getByText('Forgot Password', { exact: true });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.backToLoginButton = page.getByRole('button', {name: 'Back to Login'});
    this.forgotPasswordvitelLogo = page.locator("img[src='/src/assets/images/brands/logo-dark.svg']");
    this.forgotPasswordSignUpLink = page.getByRole('link', {name: 'Signup'});
}

//Verify forgot password link navigates to forgot password page and check the UI elements on forgot password page
        async verifyForgotpasswordLinkNavigationAndUIVerification() {
            await this.forgotPasswordLink.click();
            await expect(this.welcomeText).toBeVisible();
            await expect(this.emailInput).toBeVisible();
            await expect(this.emailText).toBeVisible();
            await expect(this.forgotPasswordText).toBeVisible();
            await expect(this.submitButton).toBeVisible();
            await expect(this.backToLoginButton).toBeVisible();
            await expect(this.joinMeetingButton).toBeVisible();
            await expect(this.forgotPasswordvitelLogo).toBeVisible();
            await expect(this.forgotPasswordSignUpLink).toBeVisible();
            await expect(this.page).toHaveURL(URLS.forgotPassword);
        }

        //verify forgot password back to login button navigation to login page
        async verifyForgotPasswordBackToLoginButtonNavigation(){
            await this.forgotPasswordLink.click();
            await this.backToLoginButton.click();
            await expect(this.page).toHaveURL(URLS.baseURL);
        }

        //verify forgot password join meeting button navigation to join meeting page
        async verifyForgotPasswordJoinMeetingButtonNavigation(){
            await this.forgotPasswordLink.click();
            await this.joinMeetingButton.click();
            await expect(this.page).toHaveURL(URLS.joinMeetings);
        }

        //verify forgot password enter email ID
        async verifyFPEnterEmailID(email: string): Promise<void> {
            await this.forgotPasswordLink.click();
            await this.emailInput.fill(email);
        }

        //verify forgot password email filed
        async verifyEmailFiled(): Promise<void> {
            await this.forgotPasswordLink.click();
            await expect(this.emailInput).toBeVisible();
            await expect(this.emailInput).toBeEditable();
            await expect(this.emailInput).toHaveAttribute('type', 'email');
            await expect(this.emailInput).toHaveAttribute('required', '');
        }
        
        //verify fprgot password prefill
        async verifyEmailPrefilled(email: string): Promise<void> {
            await expect(this.emailInput).toHaveValue(email);
        }

}