import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ForgotPasswordPage extends BasePage {
  readonly usernameInput: Locator = this.page.locator('input[name="username"]');
  readonly resetButton: Locator = this.page.getByRole('button', { name: 'Reset Password' });
  readonly usernameError: Locator = this.page.locator('.oxd-input-field-error-message');
  readonly successMessage: Locator = this.page.getByText('Reset Password link sent successfully');

  async requestReset(username: string): Promise<void> {
    if (username) await this.usernameInput.fill(username);
    await this.resetButton.click();
  }
}
