import { test, expect } from '../../fixtures/test-fixtures';
import { loadData } from '../../utils/dataLoader';
import { recordActual } from '../../utils/helpers';

const admin = loadData('admin.json');
const msg = loadData('messages.json');

test.describe('Admin - User Management search', () => {
  test.beforeEach(async ({ adminLoggedIn, sidebar, page }) => {
    await sidebar.open('Admin');
    await expect(page).toHaveURL(/admin\/viewSystemUsers/);
  });

  test('TC_08_Admin_SearchUser_ValidUsername', async ({ adminPage }) => {
    await adminPage.searchUser(admin.existingUsername);
    await expect(adminPage.rows.first()).toBeVisible();
    const first = await adminPage.usernameInRow(0);
    expect(first).toBe(admin.existingUsername);
    recordActual(`${await adminPage.rows.count()} record(s) found; first row Username = "${first}".`);
  });

  test('TC_20_Admin_SearchUser_NonExistentUsername', async ({ adminPage }) => {
    await adminPage.searchUser(admin.nonExistentUsername);
    await expect(adminPage.noRecords).toBeVisible();
    await expect(adminPage.rows).toHaveCount(0);
    recordActual(`"${msg.noRecords}" displayed; results table is empty.`);
  });
});
