import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PimPage extends BasePage {
  readonly breadcrumb: Locator = this.page.locator('.oxd-topbar-header-breadcrumb');
  readonly employeeInfoHeading: Locator = this.page.getByRole('heading', { name: 'Employee Information' });
  readonly employeeTable: Locator = this.page.locator('.oxd-table-body');
}
