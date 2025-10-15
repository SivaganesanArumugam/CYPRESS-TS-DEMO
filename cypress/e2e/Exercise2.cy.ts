// products.spec.ts
describe('Products', () => {
  it('shows products', () => {
    cy.intercept('GET', '/api/products', { fixture: 'products.json'}).as('products');
    cy.visit('/login');
    cy.wait('@products');
    cy.get('.product').should('have.length', 3);
  });
});