import {test as baseTest} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {InventoryPage} from "../pages/InventoryPage";
import {LeftNavigationPage} from "../pages/LeftNavigationPage";
import {ProductDetailPage} from "../pages/ProductDetailPage";


type PomFixturesType = {
    login: LoginPage,
    inventory: InventoryPage,
    leftNavigation: LeftNavigationPage,
    productDetail: ProductDetailPage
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
    },
    productDetail: async ({page}, use) => {
        await use(new ProductDetailPage(page));
    }
});
