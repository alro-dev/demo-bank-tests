import { Locator, Page } from '@playwright/test';

export class PaymentPage {
  readonly receiverInput: Locator;
  readonly accountInput: Locator;
  readonly amountInput: Locator;
  readonly sendButton: Locator;
  readonly closeDialogButton: Locator;
  readonly message: Locator;

  constructor(page: Page) {
    this.receiverInput = page.getByTestId('transfer_receiver');
    this.accountInput = page.getByTestId('form_account_to');
    this.amountInput = page.getByTestId('form_amount');
    this.sendButton = page.getByRole('button', { name: 'wykonaj przelew' });
    this.closeDialogButton = page.getByTestId('close-button');
    this.message = page.locator('#show_messages');
  }

  async sendTransfer(
    receiver: string,
    account: string,
    amount: string,
  ): Promise<void> {
    await this.receiverInput.fill(receiver);
    await this.accountInput.fill(account);
    await this.amountInput.fill(amount);
    await this.sendButton.click();
    await this.closeDialogButton.click();
  }
}
