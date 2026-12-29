import {Locator, Page} from "@playwright/test";

export class LeftNavigationPage {
    private readonly page: Page;
    private readonly openMenuContainer: Locator;
    private readonly resetAppStateButton: Locator;
    private readonly logoutButton: Locator;
    private readonly allItemsButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.openMenuContainer = this.page.locator('#react-burger-menu-btn');
        this.resetAppStateButton = this.page.getByRole('button', {name: 'Reset App State'});
        this.logoutButton = this.page.getByTestId('logout-sidebar-link');
        this.allItemsButton = this.page.getByTestId('inventory_sidebar_link');
    }
    async allItem(){
        await this.allItemsButton.click();
    }

    async openMenu() {
        await this.openMenuContainer.click();
    }

    async logout() {
        await this.logoutButton.click();
    }

    async resetAppState() {
        await this.resetAppStateButton.click();
    }
}