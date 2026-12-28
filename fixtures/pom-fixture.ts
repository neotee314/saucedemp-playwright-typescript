import {test as baseTest} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {InventoryPage} from "../pages/InventoryPage";


type PomFixturesType = {
    login: LoginPage,
    inventory: InventoryPage
}

export const test = baseTest.extend<PomFixturesType>({
    login: async ({page}, use) => {
        await use(new LoginPage(page));
    },
    inventory: async ({page}, use) => {
        await use(new InventoryPage(page));
    }
});
