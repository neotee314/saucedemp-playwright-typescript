import {Locator, Page} from "@playwright/test";

export class ProductDetailPage {

    private readonly page: Page;
    private readonly productDetailsContainer: Locator;
    private readonly productNameLocator: Locator;
    private readonly productDescriptionLocator: Locator;
    private readonly productPriceLocator: Locator;
    private readonly productImageLocator: Locator;
    private readonly cartBadgeLocator: Locator;
    private readonly backToProductsButtonLocator: Locator;
    private readonly addToCartButtonLocator: Locator;

    constructor(page: Page) {

        this.page = page;
        this.productDetailsContainer = page.getByTestId('inventory-item');
        this.productNameLocator = page.getByTestId('inventory-item-name');
        this.productDescriptionLocator = page.getByTestId('inventory-item-desc');
        this.productPriceLocator = page.getByTestId('inventory-item-price');
        this.productImageLocator = page.locator('.inventory_details_img_container img');
        this.cartBadgeLocator = page.getByTestId('shopping-cart-badge');
        this.backToProductsButtonLocator = page.getByRole('button', {name: 'Back to products'});
        this.addToCartButtonLocator = page.getByRole('button', {name: 'Add to Cart'});
    }


    async addToCart() {
        await this.addToCartButtonLocator.click();
    }

    async backToInventory() {
        await this.backToProductsButtonLocator.click();
        await this.page.waitForURL('**/inventory.html');
    }

    getCartButton(action: 'Add to Cart' | 'Remove'): Locator {
        return this.page.getByRole('button', {
            name: action,
            exact: true
        });
    }

    get productDetails(): Locator {
        return this.productDetailsContainer;
    }

    get productName(): Locator {
        return this.productNameLocator;
    }

    get productDescription(): Locator {
        return this.productDescriptionLocator;
    }

    get productPrice(): Locator {
        return this.productPriceLocator;
    }

    get productImage(): Locator {
        return this.productImageLocator;
    }

    get cartBadge(): Locator {
        return this.cartBadgeLocator;
    }

    get backToProductsButton(): Locator {
        return this.backToProductsButtonLocator;
    }
}
