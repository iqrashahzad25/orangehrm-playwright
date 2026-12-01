import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { routes } from '../config/env.config';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator = this.page.locator('input[name="username"]');
  readonly passwordInput: Locator = this.page.locator('input[name="password"]');
  readonly loginButton: Locator = this.page.getByRole('button', { name: 'Login' });
  readonly forgotLink: Locator = this.page.getByText('Forgot your password?');
  readonly errorAlert: Locator = this.page.locator('.oxd-alert-content-text');
  readonly allFieldErrors: Locator = this.page.locator('.oxd-input-field-error-message');
  readonly usernameError: Locator = this.page
    .locator('.oxd-input-group')
    .filter({ has: this.usernameInput })
    .locator('.oxd-input-field-error-message');
  readonly passwordError: Locator = this.page
    .locator('.oxd-input-group')
    .filter({ has: this.passwordInput })
    .locator('.oxd-input-field-error-message');

  async goto(): Promise<void> {
    await this.page.goto(routes.login);
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async login(username: string, password: string): Promise<void> {
    if (username) await this.usernameInput.fill(username);
    if (password) await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async openForgotPassword(): Promise<void> {
    await this.forgotLink.click();
  }
}
