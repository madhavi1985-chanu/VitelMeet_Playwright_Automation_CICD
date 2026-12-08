import {Page, Locator, expect } from "@playwright/test";
import { URLS } from '../utils/urls';
import loginData from '../test_data/loginData.json';

export class Loginpage {
readonly page: Page;
readonly subTitle: Locator;
readonly emailText: Locator;
readonly passwordText: Locator;
readonly signInButton: Locator;
readonly forgotPasswordLink: Locator;
readonly signUpLink: Locator;
readonly rememberMeCheckbox: Locator;
readonly rememberMeText: Locator;
readonly emailInput: Locator;
readonly passwordInput: Locator;
//readonly noAccountText: Locator;
readonly welcomeText: Locator;
readonly eyeIcon: Locator;
readonly joinMeetingButton: Locator;
readonly vitelLogo: Locator;
readonly forgotPasswordText: Locator;
readonly submitButton: Locator;
readonly backToLoginButton: Locator;
readonly termsOfServiceLink: Locator;
readonly privacyPolicyLink: Locator;
readonly forgotPasswordvitelLogo: Locator;
readonly forgotPasswordSignUpLink: Locator;


constructor(page: Page) {
    this.page = page;
    this.emailText = page.getByLabel('Email Address');
    this.passwordText = page.getByLabel('Password');
    this.subTitle = page.locator('text=Sign in to your Account');
    this.signInButton =  page.getByRole('button', {name: 'Sign in'});
    this.forgotPasswordLink = page.locator('text=Forgot Password');
    this.signUpLink =  page.getByRole('button', {name: 'Sign in'});
    this.rememberMeCheckbox =  page.locator('#rememberMe');
    this.rememberMeText = page.locator('text=Remember me');
    this.emailInput = page.locator('#email');
    this.passwordInput =  page.locator('#password');
    //this.noAccountText =  page.locator('input[placeholder="Password"]');
    this.welcomeText = page.locator('h1.text-3xl.font-bold');
    this.eyeIcon = this.eyeIcon = page.locator('svg.lucide-eye');
    this.joinMeetingButton = page.getByRole('button', {name: 'Join Meeting'});
    this.vitelLogo = page.getByAltText('Vitel Global');
    this.forgotPasswordText = page.getByText('Forgot Password', { exact: true });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.backToLoginButton = page.getByRole('button', {name: 'Back to Login'});
    this.termsOfServiceLink = page.getByRole('link', {name: 'Terms of Service'});
    this.privacyPolicyLink = page.getByRole('link', {name: 'Privacy Policy'});
    this.forgotPasswordvitelLogo = page.locator("img[src='/src/assets/images/brands/logo-dark.svg']");
    this.forgotPasswordSignUpLink = page.getByRole('link', {name: 'Signup'});
}

 async gotoLoginpage(){
        await this.page.goto(URLS.baseURL);
        
     }

// async gotoLoginpage(): Promise<void> {
//     await this.page.goto(URLS.baseURL, {
//         // waitUntil: 'domcontentloaded',
//         // timeout: 60000
//     });
// }

     async login(email: string, password: string) {
        await this.emailInput.fill('testing@mailinator.com');
        await this.passwordInput.fill('Test@123');
        await this.signInButton.click();
     }

     //Verify UI Elements on login page
     async verifyLoginUIEmlements() {
        await expect(this.subTitle).toBeVisible();
        await expect(this.welcomeText).toBeVisible();
        //await expect(LoginPage.noAccountText).toBeVisible();
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.emailText).toBeVisible();
        await expect(this.passwordText).toBeVisible();
        await expect(this.signInButton).toBeVisible();
        await expect(this.forgotPasswordLink).toBeVisible();
        await expect(this.signUpLink).toBeVisible();
        await expect(this.rememberMeCheckbox).toBeVisible();
        await expect(this.rememberMeText).toBeVisible();
        await expect(this.eyeIcon).toBeVisible();
        await expect(this.joinMeetingButton).toBeVisible();
        await expect(this.forgotPasswordvitelLogo).toBeVisible();
        
     }

     //verify join meeting button clickable
     async verifyJoinMeetingButtonClickable() {
        //await expect(this.joinMeetingButton).toBeEditable();
        await this.joinMeetingButton.click();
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
            //await expect(this.termsOfServiceLink).toBeVisible();
            //await expect(this.privacyPolicyLink).toBeVisible();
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

        //verify valid user login with valid data
        async verifyValidUserLogin(email: string, password: string) {
            await this.emailInput.fill(email);
            await this.passwordInput.fill(password);
            await this.signInButton.click();
            //await expect(this.page).toHaveURL(URLS.home);
        }


        //verify Select Remember Me:
        async selectRememberMe(): Promise<void> {
        await this.rememberMeCheckbox.check();
    }

    //verify Unselect remember Me:
    async unSelectRememberMe(): Promise<void> {
        await this.rememberMeCheckbox.uncheck();
    }

    //Verify checkbox is selected:
    async verifyCheckboxIsSelected():Promise<void> {
        await expect(this.rememberMeCheckbox).toBeChecked();
    }

    //Verify checkbox is unselected:
    async verifyCheckboxIsUnselected(): Promise<void> {
        await expect(this.rememberMeCheckbox).not.toBeChecked();
    }

    //verify eye icon functinality
    async clickEyeIcon(): Promise<void> {
        await this.eyeIcon.click();
    }

    async enterEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async clickForgotPasswordLink(): Promise<void> {
        await this.forgotPasswordLink.click();
    }

}