import {Locator, Page} from "@playwright/test";

export class ProductDetailPage {
    private readonly page: Page;
    private readonly productDetailContainer: Locator;
    private readonly inventoryItemNameConainer: Locator;
    private readonly inventoryItemDescriptionContainer: Locator;
    private readonly inventoryItemPriceContainer: Locator;
    private readonly addToCartButton: Locator;
    private readonly imageContainer: Locator;
    private readonly backToInventoryPage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productDetailContainer = page.getByTestId('inventory_details_container');
        this.inventoryItemNameConainer = page.getByTestId('inventory-item-name');
        this.inventoryItemDescriptionContainer = page.getByTestId('inventory-item-desc');
        this.inventoryItemPriceContainer = page.getByTestId('inventory-item-price');
        this.addToCartButton = page.getByRole('button', {name: 'Add to Cart'});
        this.imageContainer = page.locator('.inventory_details_img_container');
        this.backToInventoryPage = page.getByRole('button', {name: 'Back to products'});
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async backToInventory() {
        await this.backToInventoryPage.click();
        await this.page.waitForURL('**/inventory.html');
    }

    get backToProductsButton() {
        return this.backToInventoryPage;
    }

    get name() {
        return this.inventoryItemNameConainer;
    }

    get description() {
        return this.inventoryItemDescriptionContainer;
    }

    get image(): Locator {
        return this.imageContainer.locator('img');
    }

    get productDetail() {
        return this.productDetailContainer;
    }

    get price(): Locator {
        return this.inventoryItemPriceContainer;
    }
}