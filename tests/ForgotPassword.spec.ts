import {expect, test} from "@playwright/test";
import { Loginpage } from "../pages/loginpage";
import { ForgotPasswordPage } from "../pages/forgotPasswordPage"

import { URLS } from "../utils/urls";


test.describe('Login Page Tests', () => {
    test.beforeEach(async ({page}) => {
        const LoginPage = new Loginpage(page);
        await LoginPage.gotoLoginpage();
    });

    test('verify forgot password link navigates to forgot password page and check the UI', async({page}) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.verifyForgotpasswordLinkNavigationAndUIVerification();
    });

    test('verify forgot pasword back to login button navigation to login page', async({page}) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.verifyForgotPasswordBackToLoginButtonNavigation();

    })

    test('verify forgot password join meeting button navigation to join meeting page', async({page}) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.verifyForgotPasswordJoinMeetingButtonNavigation();
})

    test('verify email filed accepts email address', async({page}) => {
        const LoginPage = new Loginpage(page);
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.verifyEmailFiled();
})






})