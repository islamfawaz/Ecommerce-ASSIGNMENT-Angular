describe('Login and Products Flow', () => {
	it('logs in and shows products', () => {
		cy.intercept('POST', '/api/auth/login', {
			statusCode: 200,
			body: { username: 'alice', token: 'jwt' }
		}).as('login');

		cy.intercept('GET', '/api/products', {
			statusCode: 200,
			body: [
				{ id: 1, name: 'Phone', price: 499 },
				{ id: 2, name: 'Laptop', price: 1299 }
			]
		}).as('products');

		cy.visit('/login');
		cy.get('input[formcontrolname="username"]').type('alice');
		cy.get('input[formcontrolname="password"]').type('secret123');
		cy.get('button[type="submit"]').click();

		cy.wait('@login');
		cy.wait('@products');
		cy.contains('h2', /products/i).should('exist');
		cy.get('li.card').should('have.length', 2);
	});
}); 