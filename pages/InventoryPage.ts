import {Locator, Page} from "@playwright/test";
import {Constants, ProductName} from "../utils/constants";

export class InventoryPage {
    private readonly page: Page;
    private readonly headerLabel: Locator;
    private readonly sortingSelectContainer: Locator;
    private readonly titleContainer: Locator;
    private readonly shoppingCartButton: Locator;
    private readonly inventoryList: Locator;
    private readonly inventoryItemName: Locator;

    constructor(page: Page) {
        this.page = page;
        this.headerLabel = page.locator(".app_logo");
        this.sortingSelectContainer = page.getByTestId("product-sort-container");
        this.titleContainer = page.getByTestId("title");
        this.shoppingCartButton = page.getByTestId("shopping-cart-link");
        this.inventoryList = page.getByTestId("inventory-list");
        this.inventoryItemName = page.getByTestId("inventory-item-name");

    }

    async openInventoryPage(): Promise<void> {
        await this.page.goto("/inventory.html");
    }

    async sortProducts(option: Constants): Promise<void> {
        await this.sortingSelectContainer.selectOption(option);
    }

    private getProductByName(name: ProductName): Locator {
        return this.inventoryList
            .getByTestId("inventory-item")
            .filter({
                has: this.inventoryItemName.getByText(name, {exact: true})
            });
    }

    getProductName(name: ProductName): Locator {
        return this.getProductByName(name).getByTestId("inventory-item-name");
    }

    getProductPrice(name: ProductName): Locator {
        return this.getProductByName(name).getByTestId("inventory-item-price");
    }

    getProductImage(name: ProductName): Locator {
        return this.getProductByName(name).locator("img.inventory_item_img");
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