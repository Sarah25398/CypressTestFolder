

export class baseCommands {
    visitPage(pageUrl) {
        return cy.visit(pageUrl).then(() => {
            cy.url().should('eq', pageUrl);
        });
    }
    getElement(element) {
        return cy.get(element).should('be.visible');
    }
    getElementAttribute(element, attribute, string) {
        return cy.get(element).then((el) => {
            return cy.get(el).should('have.attr', attribute, string);
        })
    }
    getTextElement(element) {
        return cy.get(element)
            .should('be.visible')
            .invoke('text')
            .then((text) => {
                return text.trim();
            });
    }
    getListTextElement(element) {
        const listText = [];
        return cy.get(element).each(($el) => {
            listText.push($el.text().trim());
        }).then(() => {
            return listText;
        });
    }
    fillTextElement(element, text) {
        return cy.get(element)
            .should('be.visible')
            .clear()
            .type(text)
            .should('have.value', text);
    }
    typeIntoElement(element, text) {
        return cy.get(element)
            .should('be.visible')
            .type(text)
            .should('have.value', text);
    }
    clickElement(element) {
        return cy.get(element)
            .should('be.visible')
            .should('be.enabled')
            .click();
    }






}







