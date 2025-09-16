import { baseCommands } from '../support/baseCommands'
export class HomePage {
    baseCommands;
    constructor() {
        this.baseCommands = new baseCommands();
    }
    visitHomePageSite() {
        this.baseCommands.visitPage('https://parabank.parasoft.com/parabank/index.htm')
    }
    verifySolutionTextMenu() {
        return cy.get('[class="leftmenu"] > li')
            .first()
            .invoke('text')
            .then((text) => {
                cy.log(text);
                expect(text).to.equal('Solutions');
            });
    }
    verifyLeftMenu() {
        this.baseCommands.getListTextElement('[class="leftmenu"] >li>a').then(($listText) => {
            const expectedListMenuText = ['About Us', 'Services', 'Products', 'Locations', 'Admin Page'];
            expect($listText).to.deep.equal(expectedListMenuText);
        })
    }
    clickEachMenuItem() {
        return cy.get('[class="leftmenu"] > li > a').then($list => {
            Cypress._.times($list.length, (index) => {
                cy.get('[class="leftmenu"] >li>a').eq(index).click();
                cy.url().then((url) => {
                    cy.log(url);
                })
                cy.go('back');
            })
        })
    }
    goToAboutUsPage() {
        const aboutUsElement = cy.get('[class= "leftmenu"] > li > a').eq(0);
        return aboutUsElement.then((el) => {
            return cy.get(el).invoke('attr', 'href')
                .then((href) => {
                    expect(href).to.include('about.htm');
                });
            aboutUsElement.click();
        })
    }
}