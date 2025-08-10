import { Given, When, Then } from "@cucumber/cucumber";
import { loginPage } from '../pages/loginPage';

let lPage: loginPage;

Given('user is on login page', async function () {
  lPage = new loginPage(this.page!);
  await lPage.expectOnLoginPage();
});

When('user enters user credentials', async function (dataTable) {
    const data = dataTable.rowsHash();
    console.log('data:', data);
    await lPage.enterUserName(data.username);
    await lPage.enterPassword(data.password);
    await lPage.clickLogin();
});

Then('user is logged in as {string}', async function (username: string) {
    await lPage.isUserLoggedInAs(username);
});