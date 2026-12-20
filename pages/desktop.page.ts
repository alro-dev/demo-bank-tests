import { Locator, Page } from '@playwright/test';
import { SideMenuComponent } from '../components/side-menu.component';

/** Main dashboard ("pulpit") shown after login. */
export class DesktopPage {
  readonly userName: Locator;
  readonly logoutButton: Locator;
  readonly balance: Locator;
  readonly message: Locator;
  readonly closeDialogButton: Locator;

  readonly transferReceiver: Locator;
  readonly transferAmount: Locator;
  readonly transferTitle: Locator;
  readonly transferButton: Locator;

  readonly topUpReceiver: Locator;
  readonly topUpAmount: Locator;
  readonly topUpAgreement: Locator;
  readonly topUpButton: Locator;

  readonly sideMenu: SideMenuComponent;

  constructor(page: Page) {
    this.userName = page.getByTestId('user-name');
    this.logoutButton = page.getByTestId('logout-button');
    this.balance = page.locator('#money_value');
    this.message = page.locator('#show_messages');
    this.closeDialogButton = page.getByTestId('close-button');

    this.transferReceiver = page.locator('#widget_1_transfer_receiver');
    this.transferAmount = page.locator('#widget_1_transfer_amount');
    this.transferTitle = page.locator('#widget_1_transfer_title');
    this.transferButton = page.getByRole('button', { name: 'wykonaj' });

    this.topUpReceiver = page.locator('#widget_1_topup_receiver');
    this.topUpAmount = page.locator('#widget_1_topup_amount');
    this.topUpAgreement = page.locator(
      '#uniform-widget_1_topup_agreement span',
    );
    this.topUpButton = page.getByRole('button', { name: 'doładuj telefon' });

    this.sideMenu = new SideMenuComponent(page);
  }

  async sendQuickTransfer(
    receiverId: string,
    amount: string,
    title: string,
  ): Promise<void> {
    await this.transferReceiver.selectOption(receiverId);
    await this.transferAmount.fill(amount);
    await this.transferTitle.fill(title);
    await this.transferButton.click();
    await this.closeDialogButton.click();
  }

  async topUpPhone(phoneNumber: string, amount: string): Promise<void> {
    await this.topUpReceiver.selectOption(phoneNumber);
    await this.topUpAmount.fill(amount);
    await this.topUpAgreement.click();
    await this.topUpButton.click();
    await this.closeDialogButton.click();
  }
}
