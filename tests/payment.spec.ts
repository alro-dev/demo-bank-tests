import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DesktopPage } from '../pages/desktop.page';
import { PaymentPage } from '../pages/payment.page';
import { user } from '../test-data/user.data';
import { domesticTransfer } from '../test-data/transfer.data';

test.describe('Payments', () => {
  test(
    'sends a domestic transfer from the payments page',
    { tag: ['@smoke', '@transfer'] },
    async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.open();
      await loginPage.login(user.login, user.password);
      await new DesktopPage(page).sideMenu.paymentsLink.click();

      const paymentPage = new PaymentPage(page);
      const { receiver, account, amount } = domesticTransfer;
      await paymentPage.sendTransfer(receiver, account, amount);

      await expect(paymentPage.message).toHaveText(
        `Przelew wykonany! ${amount},00PLN dla ${receiver}`,
      );
    },
  );
});
