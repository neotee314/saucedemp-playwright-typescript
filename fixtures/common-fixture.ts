import {test as baseTest} from './pom-fixture'
import {CommonUtils} from "../utils/CommonUtils";

type CommonFixturesType = {
    common: CommonUtils,
}

export const test = baseTest.extend<CommonFixturesType>({
    common: async ({}, use) => {
        use(new CommonUtils());
    }
})

