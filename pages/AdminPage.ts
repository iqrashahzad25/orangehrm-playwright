import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  readonly usernameFilter: Locator = this.group('Username').locator('input');
  readonly searchButton: Locator = this.page.getByRole('button', { name: 'Search' });
  readonly rows: Locator = this.page.locator('.oxd-table-body .oxd-table-card');
  readonly noRecords: Locator = this.page.getByText('No Records Found').first();

  async searchUser(username: string): Promise<void> {
    await this.usernameFilter.fill(username);
    await this.searchButton.click();
    await this.waitForSpinner();
  }

  /** Text of the "Username" column in the n-th result row. */
  async usernameInRow(index = 0): Promise<string> {
    return (await this.rows.nth(index).locator('.oxd-table-cell').nth(1).innerText()).trim();
  }
}
