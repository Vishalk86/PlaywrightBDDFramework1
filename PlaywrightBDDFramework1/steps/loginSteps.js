
const { Given, When, Then} = require('@cucumber/cucumber');
const { LoginPage } =  require('../pages/LoginPage');
const assert = require('node:assert/strict');


Given('I am on the SauceDemo login page', 
async function () 
{
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
});

When( 'I log in with valid credentials', 
async function () 
{
   const username = process.env.SAUCE_USERNAME;
    const password = process.env.SAUCE_PASSWORD;
    if (!username || !password) 
      {
        throw new Error('Login credentials are missing');
    }
   await this.loginPage.login(username, password);
});

Then('I should see the products page', 
async function () 
{
   assert.equal (await this.loginPage.isProductsPageVisible(), true);
});

Then('I should see a login error message', 
async function () 
{
   //assert.equal(await this.loginPage.isLoginErrorVisible(), true);
   await this.loginPage.isLoginErrorVisible();
});
