import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { DashboardPage } from '../pages/DashboardPage';
import { SidebarComponent } from '../pages/SidebarComponent';
import { PimPage } from '../pages/PimPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { AdminPage } from '../pages/AdminPage';
import { JobTitlePage } from '../pages/JobTitlePage';
import { env } from '../config/env.config';

type Fixtures = {
  loginPage: LoginPage;
  forgotPasswordPage: ForgotPasswordPage;
  dashboardPage: DashboardPage;
  sidebar: SidebarComponent;
  pimPage: PimPage;
  addEmployeePage: AddEmployeePage;
  adminPage: AdminPage;
  jobTitlePage: JobTitlePage;
  /** Logs in as Admin and waits for the Dashboard (precondition for most tests). */
  adminLoggedIn: void;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  forgotPasswordPage: async ({ page }, use) => use(new ForgotPasswordPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  sidebar: async ({ page }, use) => use(new SidebarComponent(page)),
  pimPage: async ({ page }, use) => use(new PimPage(page)),
  addEmployeePage: async ({ page }, use) => use(new AddEmployeePage(page)),
  adminPage: async ({ page }, use) => use(new AdminPage(page)),
  jobTitlePage: async ({ page }, use) => use(new JobTitlePage(page)),

  adminLoggedIn: async ({ loginPage, dashboardPage }, use) => {
    await loginPage.goto();
    await loginPage.login(env.adminUser, env.adminPassword);
    await dashboardPage.waitForLoaded();
    await use();
  },
});

export { expect } from '@playwright/test';
