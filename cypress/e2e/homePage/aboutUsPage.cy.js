
import { AboutUsPage } from "../../pages/aboutUsPage";

describe('Test Case verify About Us Page', () => {
    let aboutUsPage;
    beforeEach(() => {
        aboutUsPage = new AboutUsPage();
        aboutUsPage.visitAboutUsPage();
    }),
        it('verify Email and Password Input in About Us Page', () => {
            aboutUsPage.verifyEmailAndPasswordInput();
            aboutUsPage.verifyEnterDataOntoEmailInputAndPassWord();
        })
    it('verify Login Button', () => {
        aboutUsPage.verifyLoginButton();
    })
    it('clickOntoRegisterLinkAndForgetPassWord', () => {
        aboutUsPage.clickOntoRegisterLinkAndForgetPassWord();
    })
    it.only('loginWithValidCredentials', () => {
        aboutUsPage.loginWithValidCredentials();
    })
})