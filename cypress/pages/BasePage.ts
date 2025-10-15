class BasePage {
    visit(url: string)
    {
        cy.visit(url);
    }

    typeText(selector: string, text: string){
        cy.get(selector).type(text);
    }

    getElement(selector: string){
        return cy.get(selector);
    }

    clickElement(selector: string){
        cy.get(selector).click();
    }
}

export default BasePage;