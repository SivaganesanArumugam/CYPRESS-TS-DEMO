import { User } from "../types/users";
import { grep } from 'cypress-grep';
import { LoginUsers } from "../types/loginUsers";
export {}; // 👈 makes this a module

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to log in using UI
       * @example cy.login('username', 'password')
       */
      //login(username: string, password: string): Chainable<void>;
      login(user: User): Chainable<void>;
      createUser(user: User): Chainable<any>;
      deleteUser(username: string): Chainable<void>;
      generateUser(): Chainable<void>;
      loginAsUser(user: LoginUsers): Chainable<void>;
    }
  }
}
