import { baseCommands } from '../support/baseCommands'
import {
    AboutUSPageUrl, EmailInput, passwordInput, loginButton, ResgisterLink, ForgotLoginLink
} from '../locators/aboutUsLocator'
import { generateRandomData } from '../support/generateRandomData'

export class AboutUsPage {
    BaseCommands;
    randomData;
    constructor() {
        this.BaseCommands = new baseCommands();
        this.randomData = new generateRandomData();
    }
    visitAboutUsPage() {
        this.BaseCommands.visitPage(AboutUSPageUrl);
    }
    verifyEmailAndPasswordInput() {
        this.BaseCommands.getElement(EmailInput).should('exist');
        this.BaseCommands.getElement(passwordInput).should('exist');
    }
    verifyEnterDataOntoEmailInputAndPassWord() {
        const emailData = this.randomData.generateRandomString(5) + '@gmail.com';
        const passwordData = this.randomData.generateRandomString(5);
        this.BaseCommands.fillTextElement(EmailInput, emailData);
        this.BaseCommands.fillTextElement(passwordInput, passwordData);
    }
    verifyLoginButton() {
        this.BaseCommands.getElement(loginButton).then((el) => {
            return cy.get(el).should('be.visible');
        })
    }
    clickOntoRegisterLinkAndForgetPassWord() {
        cy.get('a').contains('Register').should('be.visible').click();
        this.BaseCommands.getUrl().should('include', 'register.htm');
        cy.go('back');
        cy.get('a').contains('Forgot login info?').should('be.visible').click();
        this.BaseCommands.getUrl().should('include', 'lookup.htm');
        cy.go('back');

    }
    loginWithValidCredentials() {
        cy.fixture('userAndPassWord').then((user) => {
            user.forEach((user) => {
                cy.log(user.username);
                cy.log(user.password);
                this.BaseCommands.fillTextElement(EmailInput, user.username);
                this.BaseCommands.fillTextElement(passwordInput, user.password);
                this.BaseCommands.clickElement(loginButton);
            })
        })
    }








}