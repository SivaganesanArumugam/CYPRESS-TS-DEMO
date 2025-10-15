import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    //experimentalStudio: true,
    baseUrl: 'https://the-internet.herokuapp.com', // ✅ required for cy.session()
    env:{
      "validUser": { "username": "tomsmith", "password": "SuperSecretPassword!" },
      "invalidUser": { "username": "wrong", "password": "wrong" }
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-grep/src/plugin')(config);
      return config;
    },    
  },
});
