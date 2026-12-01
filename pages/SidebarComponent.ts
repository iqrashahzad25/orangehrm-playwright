import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SidebarComponent extends BasePage {
  readonly searchBox: Locator = this.page.getByPlaceholder('Search');
  readonly menuNames: Locator = this.page.locator('.oxd-main-menu-item--name');

  menuLink(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async open(name: string): Promise<void> {
    await this.menuLink(name).click();
  }

  async search(text: string): Promise<void> {
    await this.searchBox.click();
    await this.searchBox.fill(text);
  }

  async visibleMenuNames(): Promise<string[]> {
    return (await this.menuNames.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }
}
