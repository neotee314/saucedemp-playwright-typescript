import {test as baseTest} from './common-fixture';


type HooksFixturesType = {
    openLoginPage: void,
    logout: void
}

export const test = baseTest.extend<HooksFixturesType>({
    openLoginPage: async ({login}, use) => {
        await login.openLoginPage();
        await use();
    },
    logout: async ({leftNavigation}, use) => {
        await leftNavigation.logout();
        await use();
    }
})

export {expect} from '@playwright/test';