import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { routes } from '../config/env.config';

export class AddEmployeePage extends BasePage {
  readonly firstName: Locator = this.page.locator('input[name="firstName"]');
  readonly lastName: Locator = this.page.locator('input[name="lastName"]');
  readonly employeeId: Locator = this.group('Employee Id').locator('input');
  readonly createLoginToggle: Locator = this.page.locator('.oxd-switch-input');
  readonly username: Locator = this.group('Username').locator('input');
  readonly password: Locator = this.group('Password').locator('input');
  readonly confirmPassword: Locator = this.group('Confirm Password').locator('input');
  readonly saveButton: Locator = this.page.getByRole('button', { name: 'Save' });

  /** Error message nearest to the First Name input (works for grouped name fields). */
  readonly firstNameError: Locator = this.firstName
    .locator('xpath=ancestor::div[.//span[contains(@class,"oxd-input-field-error-message")]][1]')
    .locator('.oxd-input-field-error-message');

  async goto(): Promise<void> {
    await this.page.goto(routes.addEmployee);
    await this.firstName.waitFor({ state: 'visible' });
    // Employee Id is auto-filled asynchronously; wait for it before editing the form.
    await expect(this.employeeId).not.toHaveValue('').catch(() => undefined);
    await this.waitForSpinner();
  }

  async fillName(first: string, last: string): Promise<void> {
    if (first) await this.firstName.fill(first);
    if (last) await this.lastName.fill(last);
  }

  async setEmployeeId(id: string): Promise<void> {
    await this.employeeId.fill('');
    await this.employeeId.fill(id);
  }

  async enableLogin(): Promise<void> {
    await this.createLoginToggle.click({ force: true });
    await this.username.waitFor({ state: 'visible' });
  }

  async fillLoginDetails(user: string, pass: string, confirm: string = pass): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.confirmPassword.fill(confirm);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }
}
