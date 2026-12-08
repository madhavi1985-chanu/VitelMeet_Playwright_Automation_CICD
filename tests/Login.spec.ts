import {expect, test} from "@playwright/test";
import { Loginpage } from "../pages/loginpage";
import { ForgotPasswordPage } from "../pages/forgotPasswordPage";
import { URLS } from "../utils/urls";
import loginData from '../test_data/loginData.json';
import { OTPPage } from "../pages/otppage";
import { text } from "node:stream/consumers";


test.describe('Login Page Tests', () => {
    test.beforeEach(async ({page}) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await LoginPage.gotoLoginpage();
    });

    test('Verify Login Page Title', async ({page}) => {
         const LoginPage = new Loginpage(page);
            await expect(page).toHaveTitle('Vitel Global | Video Conferencing');

    });

    test('Verify Login Page URL', async ({page}) => {
        const LoginPage =new Loginpage(page);
        await expect(page).toHaveURL(URLS.baseURL);
    });

    test('Verify Login UI Elemnets', async ({page}) => { 
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyLoginUIEmlements();

    });

    test('Verify forgot Password Link', async ({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.forgotPasswordLink.click();
        await expect(page).toHaveURL(URLS.forgotPassword);

    });

    test('verify Join Meeting Button Clicable', async ({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyJoinMeetingButtonClickable();
    });

    test('verify forgot password link navigates to forgot password page and check the UI', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyForgotpasswordLinkNavigationAndUIVerification();
    });

    test('verify forgot pasword back to login button navigation to login page', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyForgotPasswordBackToLoginButtonNavigation();

    })

    test('verify forgot password join meeting button navigation to join meeting page', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyForgotPasswordJoinMeetingButtonNavigation();
    })

    test('verify valid user login with valid data', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);
    })

    test('verify remember me checkbox functionality', async({page}) => {
        const LoginPage = new Loginpage(page);
        await expect(LoginPage.rememberMeCheckbox).toBeVisible();
    })

    test('Verify Remember Me checkbox is selected', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.selectRememberMe();
    })

    test('Verify Remember Me checkbox is Unselected', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.selectRememberMe();
        await LoginPage.unSelectRememberMe();
        await LoginPage.verifyCheckboxIsUnselected();
    })

    test('Verify password is hidden by default', async({page}) => {
        const LoginPage = new Loginpage(page);
        await expect(LoginPage.passwordInput).toHaveAttribute('type', 'password');

    })

    test('Verify password is visible after clicking eye icon', async({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);
        await LoginPage.clickEyeIcon();
        await expect(LoginPage.passwordInput).toHaveAttribute('type', 'text');
    })

    test('Verify email is transferred from Login page to Forgot Password page', async({ page }) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page)
        await LoginPage.enterEmail(loginData.valid_user.email);
        await LoginPage.clickForgotPasswordLink();
        await forgotPasswordPage.verifyEmailFiled();
    })

    test('Verify invalid email is transferred from Login page to Forgot Password page', async({ page }) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page)
        await LoginPage.enterEmail(loginData.Invalid_user.email);
        await LoginPage.clickForgotPasswordLink();
        await forgotPasswordPage.verifyEmailFiled();
    })

    test('Verify empty email is carried forward to Forgot Password page', async({ page }) => {
        //const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await expect(forgotPasswordPage.emailInput).toHaveValue('');
    })

    

});

    