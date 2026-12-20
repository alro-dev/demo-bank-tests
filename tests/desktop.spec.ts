import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DesktopPage } from '../pages/desktop.page';
import { user } from '../test-data/user.data';
import { quickTransfer, mobileTopUp } from '../test-data/transfer.data';

test.describe('Dashboard', () => {
  let desktop: DesktopPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(user.login, user.password);
    desktop = new DesktopPage(page);
  });

  test(
    'sends a quick transfer and shows a confirmation',
    { tag: ['@smoke', '@transfer'] },
    async () => {
      const { receiverId, receiverName, amount, title } = quickTransfer;

      await desktop.sendQuickTransfer(receiverId, amount, title);

      await expect(desktop.message).toHaveText(
        `Przelew wykonany! ${receiverName} - ${amount},00PLN - ${title}`,
      );
    },
  );

  test(
    'tops up a phone and shows a confirmation',
    { tag: '@topup' },
    async () => {
      const { phoneNumber, amount } = mobileTopUp;

      await desktop.topUpPhone(phoneNumber, amount);

      await expect(desktop.message).toContainText(
        `Doładowanie wykonane! ${amount},00PLN na numer ${phoneNumber}`,
      );
    },
  );

  test(
    'decreases the balance by the top-up amount',
    { tag: '@topup' },
    async () => {
      const { phoneNumber, amount } = mobileTopUp;
      const balanceBefore = Number(await desktop.balance.innerText());

      await desktop.topUpPhone(phoneNumber, amount);

      await expect(desktop.balance).toHaveText(
        `${balanceBefore - Number(amount)}`,
      );
    },
  );
});
