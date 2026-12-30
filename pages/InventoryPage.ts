import {Locator, Page} from "@playwright/test";
import {SortOption, ProductName} from "../utils/constants";

export class InventoryPage {
    private readonly page: Page;
    private readonly headerLabel: Locator;
    private readonly sortingSelectContainer: Locator;
    private readonly titleContainer: Locator;
    private readonly shoppingCartButton: Locator;
    private readonly inventoryList: Locator;


    constructor(page: Page) {
        this.page = page;
        this.headerLabel = page.locator(".app_logo");
        this.sortingSelectContainer = page.getByTestId("product-sort-container");
        this.titleContainer = page.getByTestId("title");
        this.shoppingCartButton = page.getByTestId("shopping-cart-link");
        this.inventoryList = page.getByTestId("inventory-list");

    }

    async openInventoryPage(): Promise<void> {
        await this.page.goto("/inventory.html");
    }

    async sortProducts(option: SortOption): Promise<void> {
        await this.sortingSelectContainer.selectOption(option);
    }

    private getProductByName(name: ProductName): Locator {
        return this.inventoryList.getByTestId("inventory-item").filter({hasText: name});
    }

    async openProductDetailByName(name: ProductName) {
        const product = this.getProductByName(name);
        await product.getByTestId('inventory-item-description').locator('a').click();
    }

    async openProductDetailByImage(name: ProductName) {
        const product = this.getProductByName(name);
        await product.locator('.inventory_item_img').locator('a').click();
    }

    async addProductToCart(name: ProductName) {
        const product = this.getProductByName(name);
        await product.getByRole('button', {name: 'Add to cart'}).click();
    }

    async removeProductFromCart(name: ProductName) {
        const product = this.getProductByName(name);
        await product.getByRole('button', {name: 'Remove'}).click();
    }

    async getProductNames() {
        const productNames = this.page.getByTestId("inventory-item-name");
        return (await productNames.allTextContents()).map(name => name.trim());
    }

    async getProductPrices() {
        const prices = await this.page.getByTestId('inventory-item-price').allTextContents();

        return prices.map(price => Number(price.replace('$', '').trim()));
    }

    getProductPrice(name: ProductName): Locator {
        return this.getProductByName(name).getByTestId("inventory-item-price");
    }

    getProductImage(name: ProductName): Locator {
        return this.getProductByName(name).locator("img.inventory_item_img");
    }

    getProductButton(name: ProductName): Locator {
        return this.getProductByName(name).getByRole('button', {name: /^(Add to cart|Remove)$/, exact: true});
    }


    get appLogo(): Locator {
        return this.headerLabel;
    }

    get pageTitle(): Locator {
        return this.titleContainer;
    }

    get shoppingCart(): Locator {
        return this.shoppingCartButton;
    }

}