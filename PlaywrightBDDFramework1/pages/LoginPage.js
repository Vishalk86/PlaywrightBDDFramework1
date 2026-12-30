const { expect } = require("@playwright/test");

class LoginPage 
{
  constructor(page) 
  {
    this.page = page;

    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.productsTitle = page.locator('[data-test="title"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async open() 
  {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) 
  {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isProductsPageVisible() 
  {
    await this.productsTitle.waitFor({state: 'visible'});
    //return (await this.productsTitle.textContent()).trim() === 'Products';

    //by using expect
     await expect(this.productsTitle).toHaveText('Products');
     return true;
  }

  async isLoginErrorVisible() 
  {
    //await this.errorMessage.waitFor({state: 'visible'});
    //return await this.errorMessage.isVisible();

    //by using expect
    await expect(this.errorMessage).toBeVisible();
    //return true;
  }
}

module.exports = { LoginPage };
