import {Locator, Page} from "@playwright/test";

export class LeftNavigationPage {
    private readonly page: Page;
    private readonly openMenuContainer: Locator;
    private readonly resetAppStateButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.openMenuContainer = this.page.locator('#react-burger-menu-btn');
        this.resetAppStateButton = this.page.getByRole('button', {name: 'Reset App State'});
    }

    async openMenu() {
        await this.openMenuContainer.click();
    }

    async resetAppState() {
        await this.resetAppStateButton.click();
    }
}