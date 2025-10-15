import LoginPage from "../pages/LoginPage";

import users from "../fixtures/usersList.json"; // JSON import
import { user } from "../types/users"; //interface

describe('Login with data driven', () => {    

    (users as user[]).forEach((user) => {
        it(`should login with ${user.username}`, () => {
            cy.login(user);

            //cy.url().should('contains', user.expectedUrl);
            //LoginPage.getFlashMessage().should('contain', user.expectedMessage);
        });
    });
});