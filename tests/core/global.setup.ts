import {test, expect} from '../../fixtures/hooks-fixture';


test('Global Setup for Auto Login', async ({openLoginPage, page, login, encryptionUtil}) => {
    const username = encryptionUtil.decryptData(process.env.USER_NAME!);
    const password = encryptionUtil.decryptData(process.env.PASSWORD!);
    const credentials = {
        username: username,
        password: password,
    }
    await login.login(credentials);
    await expect(page).toHaveURL(`${process.env.BASE_URL}/inventory.html`);
    await expect(page).toHaveTitle('Swag Labs');

    await page.context().storageState({path: './.auth/auth.json'});
})