import { test, expect } from '../../fixtures/test-fixtures';
import { recordActual } from '../../utils/helpers';

test.describe('Logout', () => {
  test('TC_02_Logout_ValidSession', async ({ page, adminLoggedIn, dashboardPage, loginPage }) => {
    await dashboardPage.logout();
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
    recordActual(`Logged out; redirected to ${page.url()} and Login button is visible.`);
  });
});
