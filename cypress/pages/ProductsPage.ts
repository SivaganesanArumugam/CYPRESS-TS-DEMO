import BasePage from "./BasePage";

class ProductsPage extends BasePage {
    private url = '/products';
    private productslist = '[data-cy="product-list"] li';

    open()
    {
        super.visit(this.url);
    }

    getProductsList(){
        return super.getElement(this.productslist);
    }
}

export default new ProductsPage();