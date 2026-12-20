import { Locator, Page } from '@playwright/test';

export class SideMenuComponent {
  readonly paymentsLink: Locator;

  constructor(page: Page) {
    this.paymentsLink = page.getByRole('link', { name: 'płatności' });
  }
}
