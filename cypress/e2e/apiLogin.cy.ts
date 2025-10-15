describe ('Api login tests', () => {

    it ('should login successfully and return a token', () => {
        cy.request('POST', 'https://reqres.in/api/login', 
            { 
                email: 'eve.holt@reqres.in', 
                password: 'cityslicka'
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body).to.have.property('token');
                expect(response.body.token).to.be.a('string');
            });    

    });

    it.only ('should fail with invalid credentials', () => {
        /*cy.request({
            method: 'POST',
            url: 'https://reqres.in/api/login',
            body: {
                email: 'test@test.com',
                password: 'city'
            }, failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(401);
            expect(response.body).to.have.property('error');
        });*/

        cy.intercept('POST', 'https://reqres.in/api/login', {
            delay: 1000,
            statusCode: 500,
            body: { error: 'Internal Server Error' },         
            
        }).as('invaliduser');

        cy.request('POST', 'https://reqres.in/api/login');

        cy.wait('@invaliduser');
        

        
    });
});