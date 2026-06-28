const {test,expect} = require('@playwright/test');
const {TloginPage} = require('../pageobjects/TloginPage');

test('Webs App login', async ({page}) => {
    const userName= "pratik121991mishra@gmail.com";
    const password="Qwer@123";
    // const productName:'Zara Coat 4';
    // const products = page.locator(".card-body");

    const tloginPage = new TloginPage(page);
    await tloginPage.goTo();
    await tloginPage.validLogin(email,password);

});