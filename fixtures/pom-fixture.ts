import {test as baseTest} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {InventoryPage} from "../pages/InventoryPage";
import {LeftNavigationPage} from "../pages/LeftNavigationPage";


type PomFixturesType = {
    login: LoginPage,
    inventory: InventoryPage,
    leftNavigation: LeftNavigationPage
}

export const test = baseTest.extend<PomFixturesType>({
    login: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    inventory: async ({page}, use) => {
        await use(new InventoryPage(page));
    },
    leftNavigation: async ({page}, use) => {
        await use(new LeftNavigationPage(page));
    }
});
