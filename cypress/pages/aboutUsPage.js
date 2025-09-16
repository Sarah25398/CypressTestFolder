import { baseCommands } from '../support/baseCommands'
import { AboutUSPageUrl, EmailInput, passwordInput } from '../../locators/AboutUsPageLocators'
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







}