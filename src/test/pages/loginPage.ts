import { Page, expect } from '@playwright/test';

export class loginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async expectOnLoginPage() {
    await expect(this.page).toHaveURL(/login/);
    await expect(this.page.locator('#userName')).toBeVisible();
  }

  async enterUserName(username: string) {
    await this.page.getByRole('textbox', { name: 'UserName' }).fill(username);
  }

  async enterPassword(password: string) {
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
  }

  async clickLogin() {
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async isUserLoggedInAs(username: string) {
    const userText = await this.page.getByText(username);
    await expect(userText).toBeVisible();
  }
}