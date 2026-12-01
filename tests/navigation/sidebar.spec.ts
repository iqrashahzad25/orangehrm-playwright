import { test, expect } from '../../fixtures/test-fixtures';
import { recordActual } from '../../utils/helpers';

test.describe('Sidebar navigation', () => {
  test('TC_05_Navigation_SidebarPIM', async ({ page, adminLoggedIn, sidebar, pimPage }) => {
    await sidebar.open('PIM');
    await expect(page).toHaveURL(/\/pim\/viewEmployeeList/);
    await expect(pimPage.employeeInfoHeading).toBeVisible();
    await expect(pimPage.employeeTable).toBeVisible();
    recordActual(`PIM opened at ${page.url()}; Employee Information panel and employee list displayed.`);
  });

  test('TC_06_Navigation_SidebarSearch', async ({ adminLoggedIn, sidebar }) => {
    await sidebar.search('Leave');
    await expect
      .poll(async () => (await sidebar.visibleMenuNames()).length, { message: 'filtered menu count' })
      .toBeGreaterThan(0);
    const names = await sidebar.visibleMenuNames();
    expect(names.every((n) => /leave/i.test(n))).toBeTruthy();
    await expect(sidebar.menuLink('PIM')).toHaveCount(0);
    await expect(sidebar.menuLink('Admin')).toHaveCount(0);
    recordActual(`Sidebar filtered to: ${names.join(', ')}; PIM and Admin hidden.`);
  });
});
