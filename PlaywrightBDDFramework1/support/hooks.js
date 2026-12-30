
require('dotenv').config();
const {BeforeAll, Before, After,  AfterAll, Status, setDefaultTimeout} = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
setDefaultTimeout(30 * 1000);

let browser;

BeforeAll(
async function () 
{
  browser = await chromium.launch
  ({
     headless: true
  });
});

Before(
async function () 
{
  this.browser = browser;
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(10000);
});

After(
async function (scenario) 
{
  if (scenario.result.status === Status.FAILED && this.page) 
    {
      const screenshot = await this.page.screenshot({fullPage: true});
      await this.attach(screenshot, 'image/png');
    }

  if (this.context) 
    {
      await this.context.close();
    }
});

AfterAll(
async function () 
{
  if (browser) 
   {
    await browser.close();
    }
});
