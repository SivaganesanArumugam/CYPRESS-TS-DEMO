// create a user via API
Cypress.Commands.add('createUser', (user: { username: string, password: string }) =>
{
  cy.request({
      method: 'POST',
      url: '/api/users',
      body: user
    }).then((response) => {
      expect(response.status).to.eq(204);
      return response.body;      
    });
});

// Delete a user via API
Cypress.Commands.add('deleteUser', (username: string) => {
  cy.request({
    method: 'DELETE',
    url: `/api/users/${username}`,
  }).then((response) => {
    expect(response.status).to.eq(200);    
  })
});