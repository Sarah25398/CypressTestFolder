import { baseCommands } from "../support/baseCommands";
import { CustomerFormLookUpUrl, CustomerFormList, CustomerFormInput } from "../locators/customerLookUp";


export class CustomerLookUp {
    BaseCommands;
    constructor() {
        this.BaseCommands = new baseCommands();
    }
    visitCustomerLookUpPage() {
        this.BaseCommands.visitPage(CustomerFormLookUpUrl);
    }
    verifyCustomerFormList() {
        cy.get(CustomerFormList).then($list => {
            Cypress._.times($list.length, (index) => {
                cy.get(CustomerFormList).eq(index).invoke('text').then((text) => {
                    cy.log(text);
                    const expectedList = ['First Name:', 'Last Name:', 'Address:', 'City:', 'State:', 'Zip Code:', 'SSN:'];
                    expect(text).to.equal(expectedList[index]);
                })
            })
        })
    }
    verifyEnterDataOntoCustomerFormInput() {
        cy.fixture('lookUpData').then((data) => {
            cy.get(CustomerFormInput).each(($el, index) => {
                cy.wrap($el).type(data[index]).should('have.value', data[index]);
            })
        })

    }
}