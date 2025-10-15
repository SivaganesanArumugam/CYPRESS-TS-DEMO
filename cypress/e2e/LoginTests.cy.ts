import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import users from "../fixtures/loginUsers.json";
import { userrole } from "../types/userrole";

// login.spec.ts
describe('Login Test', () => {

  const allusers: userrole[] = users;
  const validUsers: userrole[] = users.filter( user => user.usertype === 'Admin' || user.usertype === 'Regular');  
  const lockedUsers: userrole[] = users.filter( user => user.usertype === 'Locked');  
 
  beforeEach(() => {
    LoginPage.open();    
  });

  validUsers.forEach(user => {
    it(`logs in ${user.usertype} user ${user.username}`, () => {        
      cy.loginAsUser(user);

      LoginPage.getFlashMessage().should('contain.text', 'You logged into a secure area!');
      cy.url().should('include', DashboardPage.getDashboardUrl());

      //Role Specific assertions
      switch (user.usertype) {
        case 'Admin':
          //DashboardPage.getAdminPanel().should('be.visible');
          break;
        case 'Regular':
          //DashboardPage.getRegularPanel().should('be.visible');
          break;
      }
    });
  });  

  lockedUsers.forEach(lockeduser => {
    it(`denies access for locked user ${lockeduser.username}`, () => {        
      cy.loginAsUser(lockeduser);

      LoginPage.getFlashMessage().should('contain.text', 'Your username is invalid!');
      cy.url().should('include', LoginPage.getLoginPageUrl());
    });
  });
});          
    
