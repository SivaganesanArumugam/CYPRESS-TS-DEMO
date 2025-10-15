import LoginPage from '../pages/LoginPage';

import DashboardPage from '../pages/DashboardPage';

describe('Login tests with fixtures + session', () => {
  let users: any;

  before(() => {
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  it('should login with valid credentials', () => {
    // Assertions happen inside cy.login
    //cy.login(users.validUser.username, users.validUser.password);
  });

  it('should logout successfully', () => {
    //cy.login(users.validUser.username, users.validUser.password);

    // Logout after login inside session
    DashboardPage.logout();

    // After logout, flash message appears on login page
    cy.url({ timeout: 10000 }).should('include', '/login');
    cy.get('#flash', { timeout: 10000 }).should('contain', 'You logged out of the secure area!');
  });

  it('should fail login with invalid credentials', () => {
    cy.session([users.invalidUser.username, users.invalidUser.password], () => {
      LoginPage.open();
      LoginPage.enterUsername(users.invalidUser.username);
      LoginPage.enterPassword(users.invalidUser.password);
      LoginPage.submit();

      cy.url({ timeout: 10000 }).should('include', '/login');
      cy.get('#flash', { timeout: 10000 }).should('contain', 'Your username is invalid!');
    });
  });
});

it('test', function() {
  cy.visit('https://the-internet.herokuapp.com/')
  
  cy.get('body').click();
});
