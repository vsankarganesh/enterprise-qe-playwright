import { Page, Locator } from "@playwright/test";

export class LoginPage {

    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    constructor(
        private readonly page: Page
    ) {
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        //await this.page.pause();  //Testing pause
        await this.loginButton.click();
    }
}