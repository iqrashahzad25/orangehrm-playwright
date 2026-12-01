import { test, expect } from '../../fixtures/test-fixtures';
import { loadData } from '../../utils/dataLoader';
import { recordActual } from '../../utils/helpers';

const login = loadData('login.json');
const msg = loadData('messages.json');

test.describe('Forgot password', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.openForgotPassword();
  });

  test('TC_03_ForgotPassword_ValidUsername', async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.requestReset(login.valid.username);
    await expect(forgotPasswordPage.successMessage).toBeVisible();
    recordActual(`"${msg.resetSent}" confirmation displayed.`);
  });

  test('TC_18_ForgotPassword_EmptyUsername', async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.requestReset('');
    await expect(forgotPasswordPage.usernameError).toHaveText(msg.required);
    await expect(forgotPasswordPage.successMessage).toHaveCount(0);
    recordActual(`"${msg.required}" displayed under Username; no success message shown.`);
  });
});
