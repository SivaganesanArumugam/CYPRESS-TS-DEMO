import ProductsPage from "../pages/ProductsPage";
import { product } from "../types/product";

describe ('product tests', () => {

    let productsList: product[];

    before (() => {
        cy.fixture<product[]>('products.json').then((data) => {
            productsList = data;
        });
    });

    it ('Get product lists', () => {
        cy.intercept('GET', '/api/product', {fixture: 'products.json'}).as('getProducts');
        ProductsPage.open();
        cy.wait('@getProducts');

        ProductsPage.getProductsList().should('have.length', productsList.length);

        productsList.forEach((product, index) => {
            ProductsPage.getProductsList().eq(index).should('contain.text', product.name);

        });         

    });
});