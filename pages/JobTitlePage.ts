import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class JobTitlePage extends BasePage {
  readonly jobMenuTab: Locator = this.page.locator('.oxd-topbar-body-nav-tab').filter({ hasText: /^\s*Job\s*$/ });
  readonly jobTitlesItem: Locator = this.page.getByRole('menuitem', { name: 'Job Titles' });
  readonly addButton: Locator = this.page.getByRole('button', { name: 'Add' });
  readonly titleInput: Locator = this.group('Job Title').locator('input');
  readonly saveButton: Locator = this.page.getByRole('button', { name: 'Save' });

  async openViaMenu(): Promise<void> {
    await this.jobMenuTab.click();
    await this.jobTitlesItem.click();
    await this.addButton.waitFor({ state: 'visible' });
  }

  async addTitle(title: string): Promise<void> {
    await this.addButton.click();
    await this.titleInput.fill(title);
    await this.saveButton.click();
  }

  listItem(title: string): Locator {
    return this.page.getByText(title, { exact: true });
  }
}
