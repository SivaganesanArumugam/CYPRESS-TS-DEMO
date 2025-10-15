import LoginPage from "../pages/LoginPage";
import { user } from "../types/users";
import  users from "../fixtures/users.json"


describe ('login tests', () => {        

    users.forEach((u: user) => {
        it(`login with valid username ${u.username}`, () => {
        LoginPage.open();
        cy.login(u);
        
        LoginPage.getFlashMessage().should('contain.text', 'You logged into a secure area!');        
    });

    });

    
});