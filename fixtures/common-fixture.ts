import {test as baseTest} from './pom-fixture'
import {EncryptionUtils} from "../utils/EncryptionUtils";

type CommonFixturesType = {
    encryptionUtil: EncryptionUtils,
}

export const test = baseTest.extend<CommonFixturesType>({
    encryptionUtil: async ({}, use) => {
        use(new EncryptionUtils());
    }
})

