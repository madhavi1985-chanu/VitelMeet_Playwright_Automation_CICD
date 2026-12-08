import { test, expect, Page } from '@playwright/test';
import { Loginpage } from '../pages/loginpage';
import loginData from '../test_data/loginData.json';
import { OTPPage } from '../pages/otppage';
import { MailinatorPage } from '../pages/mailinatorPage';

test.describe('Login Page Tests', () => {
    test.beforeEach(async ({page}) => {
        const LoginPage = new Loginpage(page);
        const otpPage = new OTPPage(page);
        await LoginPage.gotoLoginpage();
    }); 

    //Verify Otp page UI elements
    test('Verify OTP page UI Elements', async({page}) => {
        const LoginPage = new Loginpage(page);
        const otppage = new OTPPage(page);
        await LoginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);
        await otppage.verifyOTPUIPage();

    })

    //verify otp page back to login link
    test('verify otp page back to login', async({page}) => {
        const LoginPage = new Loginpage(page);
        const otppage = new OTPPage(page);
        await LoginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);
        await otppage.navigateBackToLogin();

    });

    //verify empty otp inputs
    test('verify Empty OTP inputs', async({page})=> {
        const LoginPage = new Loginpage(page);
        const otppage = new OTPPage(page);
        await LoginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);
        await otppage.verifyEmptyOTP();

    })

    //verify wrong otp inputs nad verify error message
    test('verify wrong otp inputs', async({page})=> {
        const LoginPage = new Loginpage(page);
        const otppage = new OTPPage(page);
        await LoginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);
        await otppage.VerifyEnteredWrongOTPErrorMsg();

    })
 

    test('verify otp expired validation', async ({ page }) => {

    test.setTimeout(220000); // 3 minutes + buffer

   const loginPage = new Loginpage(page);
    const otpPage = new OTPPage(page);

   

    await loginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);

    // Verify OTP page
    await expect(otpPage.TwoFAText).toBeVisible();

    // Wait until OTP expires
    await otpPage.verifyOTPExpiredMsg();

});

    test('verify resend otp', async ({ page }) => {

    test.setTimeout(220000);
    const loginPage = new Loginpage(page);

    const otpPage = new OTPPage(page);

    await loginPage.verifyValidUserLogin(loginData.valid_user.email, loginData.valid_user.password);


    // Wait for OTP page
    await expect(otpPage.TwoFAText).toBeVisible();

    // Wait until 3-minute OTP validity expires
    await otpPage.verifyOTPExpiredMsg();

    // Verify Resend option
    await otpPage.verifyResendLInk();

    // Click Resend
    await otpPage.verifyResendLInkClickable();

});

//Verify mailinator OTP email and extract OTP

test('Verify Vitel Global OTP email and extract OTP', async ({ page, context }) => {
    //const mailinatorPage = new MailinatorPage(page);
    const loginPage = new Loginpage(page);
    const otpPage = new OTPPage(page);
    const email = loginData.valid_user.email;
    await loginPage.verifyValidUserLogin(email, loginData.valid_user.password);
    await otpPage.verifyOTPUIPage();
    // Step 3: Open Mailinator in a separate tab
    const mailinatorTab = await context.newPage();

    const mailinatorPage = new MailinatorPage(mailinatorTab);
    await mailinatorPage.navigateToMalilinator();
    await mailinatorPage.enterEmailInMailinator(email);
    
    await mailinatorPage.waitForEmail();
    await mailinatorPage.clickFirstEmail();
    const otp = await mailinatorPage.getOTPFromEmail();


    console.log('Extracted OTP:', otp);
    await expect(otp).toMatch(/^\d{6}$/);

    // STEP 8: Return to Vitel Global OTP tab
        await page.bringToFront();

        await expect(otpPage.TwoFAText).toBeVisible();

        // STEP 9: Enter extracted OTP and verify
        await otpPage.enterOTP(otp);

        // STEP 10: Verify successful login
        await expect(page).not.toHaveURL(/login/);

        // Verify that the user is redirected to the dashboard or home page
        await expect(page).toHaveURL(/app/);

        // STEP 11: Close Mailinator tab
        await mailinatorTab.close();
    

})

    

});

