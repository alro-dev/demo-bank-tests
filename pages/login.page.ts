import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly loginInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;
  readonly passwordError: Locator;

  constructor(private readonly page: Page) {
    this.loginInput = page.getByTestId('login-input');
    this.passwordInput = page.getByTestId('password-input');
    this.loginButton = page.getByTestId('login-button');
    this.loginError = page.getByTestId('error-login-id');
    this.passwordError = page.getByTestId('error-login-password');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async login(login: string, password: string): Promise<void> {
    await this.loginInput.fill(login);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
