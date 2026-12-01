import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly heading: Locator = this.page.getByRole('heading', { name: 'Dashboard' });
  readonly userDropdown: Locator = this.page.locator('.oxd-userdropdown-tab');
  readonly userName: Locator = this.page.locator('.oxd-userdropdown-name');
  readonly logoutItem: Locator = this.page.getByRole('menuitem', { name: 'Logout' });

  async waitForLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
    await expect(this.heading).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.userDropdown.click();
    await this.logoutItem.click();
  }

  widget(title: string): Locator {
    return this.page.getByText(title, { exact: true }).first();
  }
}
