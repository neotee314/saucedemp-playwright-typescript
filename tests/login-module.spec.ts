import {test, expect} from "../fixtures/hooks-fixture";
import loginTestData from '../test-data/login-module-data.json';

for (const [userType, userData] of Object.entries(loginTestData)) {

    const credentials = {
        username: userData.username,
        password: userData.password,
    };

    test(`Verify login with user: ${userType}`, async ({
                                                           openLoginPage,
                                                           page,
                                                           login
                                                       }) => {

        await login.login(credentials);

        if (userData.expected_result === "success") {

            await expect(page).toHaveTitle('Swag Labs');
            await expect(page).toHaveURL(/inventory/);

        } else {

            const errorMessage = page.locator('[data-test="error"]');

            await expect(errorMessage).toBeVisible();

        }

    });
}