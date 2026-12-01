import { test, expect } from '../../fixtures/test-fixtures';
import { loadData } from '../../utils/dataLoader';
import { recordActual } from '../../utils/helpers';

const login = loadData('login.json');
const msg = loadData('messages.json');

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC_01_Login_ValidCredentials', async ({ page, loginPage, dashboardPage }) => {
    await loginPage.login(login.valid.username, login.valid.password);
    await dashboardPage.waitForLoaded();
    await expect(dashboardPage.userDropdown).toBeVisible();
    recordActual(`Redirected to ${page.url()}; Dashboard heading and user dropdown ("${(await dashboardPage.userName.innerText()).trim()}") are visible.`);
  });

  test('TC_11_Login_InvalidPassword', async ({ page, loginPage }) => {
    await loginPage.login(login.invalidPassword.username, login.invalidPassword.password);
    await expect(loginPage.errorAlert).toHaveText(msg.invalidCredentials);
    await expect(page).toHaveURL(/\/auth\/login/);
    recordActual(`Error "${msg.invalidCredentials}" displayed; user remained on ${page.url()}.`);
  });

  test('TC_12_Login_InvalidUsername', async ({ page, loginPage }) => {
    await loginPage.login(login.invalidUsername.username, login.invalidUsername.password);
    await expect(loginPage.errorAlert).toHaveText(msg.invalidCredentials);
    await expect(page).toHaveURL(/\/auth\/login/);
    recordActual(`Error "${msg.invalidCredentials}" displayed; user remained on the login page.`);
  });

  test('TC_13_Login_EmptyUsernameAndPassword', async ({ page, loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.usernameError).toHaveText(msg.required);
    await expect(loginPage.passwordError).toHaveText(msg.required);
    await expect(page).toHaveURL(/\/auth\/login/);
    recordActual(`"${msg.required}" displayed under both Username and Password; login blocked.`);
  });

  test('TC_14_Login_EmptyUsername', async ({ page, loginPage }) => {
    await loginPage.login('', login.valid.password);
    await expect(loginPage.usernameError).toHaveText(msg.required);
    await expect(loginPage.allFieldErrors).toHaveCount(1);
    await expect(page).toHaveURL(/\/auth\/login/);
    recordActual(`"${msg.required}" displayed under Username only; login blocked.`);
  });

  test('TC_15_Login_EmptyPassword', async ({ page, loginPage }) => {
    await loginPage.login(login.valid.username, '');
    await expect(loginPage.passwordError).toHaveText(msg.required);
    await expect(loginPage.allFieldErrors).toHaveCount(1);
    await expect(page).toHaveURL(/\/auth\/login/);
    recordActual(`"${msg.required}" displayed under Password only; login blocked.`);
  });

  test('TC_16_Login_PasswordCaseSensitive', async ({ page, loginPage }) => {
    await loginPage.login(login.uppercasePassword.username, login.uppercasePassword.password);
    await expect(loginPage.errorAlert).toHaveText(msg.invalidCredentials);
    await expect(page).toHaveURL(/\/auth\/login/);
    recordActual(`Uppercase password rejected with "${msg.invalidCredentials}".`);
  });

  test('TC_17_Login_SQLInjectionAttempt', async ({ page, loginPage }) => {
    await loginPage.login(login.sqlInjection.username, login.sqlInjection.password);
    await expect(loginPage.errorAlert).toHaveText(msg.invalidCredentials);
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.locator('body')).not.toContainText(/sql syntax|exception|stack trace/i);
    recordActual(`SQL injection rejected with "${msg.invalidCredentials}"; no database/server error shown.`);
  });
});
