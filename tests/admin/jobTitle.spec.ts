import { test, expect } from '../../fixtures/test-fixtures';
import { loadData } from '../../utils/dataLoader';
import { recordActual, uniqueSuffix } from '../../utils/helpers';

const admin = loadData('admin.json');
const msg = loadData('messages.json');

test.describe('Admin - Job Titles', () => {
  test('TC_09_Admin_AddJobTitle_Valid', async ({ page, adminLoggedIn, sidebar, jobTitlePage }) => {
    // unique suffix: the demo rejects duplicate job titles
    const title = `${admin.jobTitle} ${uniqueSuffix()}`;
    await sidebar.open('Admin');
    await jobTitlePage.openViaMenu();
    await expect(page).toHaveURL(/viewJobTitleList/);
    await jobTitlePage.addTitle(title);
    await jobTitlePage.expectToast(msg.saved);
    await expect(jobTitlePage.listItem(title)).toBeVisible();
    recordActual(`"${msg.saved}" toast shown; "${title}" appears in the Job Titles list.`);
  });
});
