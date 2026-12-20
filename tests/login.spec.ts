import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DesktopPage } from '../pages/desktop.page';
import { user, tooShort } from '../test-data/user.data';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test(
    'logs in with valid credentials and shows the user name',
    { tag: ['@smoke', '@login'] },
    async ({ page }) => {
      await loginPage.login(user.login, user.password);

      await expect(new DesktopPage(page).userName).toHaveText(user.displayName);
    },
  );

  test(
    'shows an error when the login is shorter than 8 characters',
    { tag: '@login' },
    async () => {
      await loginPage.loginInput.fill(tooShort.login);
      await loginPage.loginInput.blur();

      await expect(loginPage.loginError).toHaveText(
        'identyfikator ma min. 8 znaków',
      );
    },
  );

  test(
    'shows an error when the password is shorter than 8 characters',
    { tag: '@login' },
    async () => {
      await loginPage.loginInput.fill(user.login);
      await loginPage.passwordInput.fill(tooShort.password);
      await loginPage.passwordInput.blur();

      await expect(loginPage.passwordError).toHaveText(
        'hasło ma min. 8 znaków',
      );
    },
  );

  test(
    'keeps the login button disabled for too short credentials',
    { tag: '@login' },
    async () => {
      await loginPage.loginInput.fill(tooShort.login);
      await loginPage.passwordInput.fill(tooShort.password);

      await expect(loginPage.loginButton).toBeDisabled();
    },
  );

  test(
    'logs out and returns to the login form',
    { tag: ['@smoke', '@login'] },
    async ({ page }) => {
      const desktop = new DesktopPage(page);
      await loginPage.login(user.login, user.password);
      await expect(desktop.userName).toBeVisible();

      await desktop.logoutButton.click();

      await expect(loginPage.loginInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
    },
  );
});
