import { Locator, Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Toast notification container. */
  get toast(): Locator {
    return this.page.locator('.oxd-toast');
  }

  /** Form group (label + input + error message) found by its exact label text. */
  protected group(label: string): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.locator('label', { hasText: new RegExp(`^\\s*${label}\\s*$`) }) });
  }

  /** Validation messages shown inside a labelled group. */
  fieldError(label: string): Locator {
    return this.group(label).locator('.oxd-input-field-error-message');
  }

  async waitForSpinner(): Promise<void> {
    await this.page.locator('.oxd-loading-spinner').first().waitFor({ state: 'hidden' }).catch(() => undefined);
  }

  async expectToast(text: string): Promise<void> {
    await expect(this.toast.filter({ hasText: text }).first()).toBeVisible();
  }
}
