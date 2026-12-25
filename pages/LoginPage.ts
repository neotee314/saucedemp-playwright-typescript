import {Locator, Page} from "@playwright/test";
import {Credentials} from "../types/types";

export class LoginPage {
    private readonly page: Page;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessageContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByRole('textbox', {name: 'Username'});
        this.password = page.getByRole('textbox', {name: 'Password'});
        this.loginButton = page.getByRole('button', {name: 'Login'});
        this.errorMessageContainer = page.getByTestId('error');
    }

    async openLoginPage(): Promise<void> {
        await this.page.goto(`${process.env.BASE_URL}`);
    }

    async login(credentials: Credentials): Promise<void> {
        await this.username.fill(credentials.username);
        await this.password.fill(credentials.password);
        await this.loginButton.click();
    }


    get errorMessage() {
        return this.errorMessageContainer;
    }
}