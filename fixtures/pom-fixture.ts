import {test as baseTest} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";


type PomFixturesType = {
    login: LoginPage
}

export const test = baseTest.extend<PomFixturesType>({
    login: async ({page}, use) => {
        await use(new LoginPage(page));
    }
});
