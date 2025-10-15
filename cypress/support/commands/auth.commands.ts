import LoginPage from '../../pages/LoginPage';
import { user } from '../../types/users';
//import { LoginUsers } from '../../types/loginUsers';
//import { User } from '../../types/users';

Cypress.Commands.add('login', (user: user) => {
  LoginPage.login(user);  
});

/*Cypress.Commands.add('loginAsUser', (user: LoginUsers) => {  

  cy.get('#username', { timeout: 10000 }).should('be.visible').type(user.username);
  cy.get('#password').type(user.password);
  cy.get('button[type="submit"]').click();

  // wait for dashboard
  //cy.url({ timeout: 10000 }).should('include', '/secure');
  //cy.get('#flash', { timeout: 10000 }).should('contain', 'You logged into a secure area!');
});*/