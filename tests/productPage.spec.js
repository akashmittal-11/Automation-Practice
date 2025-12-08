import{test,expect}from '@playwright/test';
import { Shop } from '../Pages/shop';
import { ProductPage } from '../Pages/productPage';
import { MyAccount } from '../Pages/myAccount';
const data = require ('../package.json')
const link = data.url;
const username = data.username
const password = data.password

test.beforeEach('Login',async({page})=>{
const myAccount = new MyAccount(page);
const shop = new Shop(page);
    await page.goto(link,{waitUntil:"load"});
    const myAccountPage = await myAccount.clickOnMyAccountTab();
    expect(myAccountPage).toContain("my-account");
    await myAccount.enterCredentials("Login",username,password);
    await myAccount.clickOnButton('login');
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
    await shop.clickOnShopLink();
    const url = page.url();
    expect(url).toContain('shop');
})


test('Add Product to the Basket From the Product Page',async({page})=>{

    const shop = new Shop(page);
    const productPage = new ProductPage(page);
    const productName = 'Thinking in HTML'
    await shop.selectProduct(productName);
    const url =  page.url();
    expect(url).toContain('thinking-in-html')
    productPage.clickOnAddToBasketButton();
    const msg = await productPage.getSuccessMsg();
    const expectedMsg = `“${productName}” has been added to your basket.`
    expect(msg).toContain(expectedMsg);
})

test('Update the Quantity of the product and add to the basket',async({page})=>{

    const shop = new Shop(page);
    const productPage = new ProductPage(page);
    const productName = 'Thinking in HTML'
    const quantity = "5";
    await shop.selectProduct(productName);
    const url =  page.url();
    productPage.updateQuantity(quantity)
    expect(url).toContain('thinking-in-html');
    productPage.clickOnAddToBasketButton();
    const msg = await productPage.getSuccessMsg();
    const expectedMsg = `${quantity} × “${productName}” have been added to your basket.`
    expect(msg).toContain(expectedMsg);

})

test('To check that product description tab is working',async({page})=>{
    const shop = new Shop(page);
    const productPage = new ProductPage(page);
    const productName = 'Thinking in HTML'
    await shop.selectProduct(productName);
    await productPage.clickOnReviewTab();
    await productPage.clickOnDescriptionTab();
    const head = await productPage.getProductDescriptionHeading();
    expect(head).toBe("Product Description");
})

test('To check that Review tab is working',async({page})=>{
    const shop = new Shop(page);
    const productPage = new ProductPage(page);
    const productName = 'Thinking in HTML'
    await shop.selectProduct(productName);
    await productPage.clickOnReviewTab();
    const head = await productPage.getReviewHeading();
    expect(head).toBe("Reviews");
})

test('To check that user is able to add reviews on the product',async({page})=>{
    const shop = new Shop(page);
    const productPage = new ProductPage(page);
    const productName = 'Thinking in HTML';
    const randomString = `${Math.random().toString(36).substring(2, 10)}`;
    const review = `It is a test random comment ${randomString}`; 
    await shop.selectProduct(productName);
    await productPage.clickOnReviewTab();
    const head = await productPage.getReviewHeading();
    expect(head).toBe("Reviews");
    await productPage.selectStar("3");
    await productPage.enterReview(review);
    await productPage.clickOnSubmitBtn();
    const found = await productPage.getAddedReviews(review);
    expect(found).toBeTruthy();

})

test.only('To check that user is not able to add comment without selecting the rating',async({page})=>{

    const shop = new Shop(page);
    const productPage = new ProductPage(page);
    const productName = 'Thinking in HTML';
    const randomString = `${Math.random().toString(36).substring(2, 10)}`;
    const review = `It is a test random comment ${randomString}`; 
    await shop.selectProduct(productName);
    await productPage.clickOnReviewTab();
    const head = await productPage.getReviewHeading();
    expect(head).toBe("Reviews");
    await productPage.enterReview(review);
    const message = await productPage.submitComment();
    console.log('Message is: ',message);
    expect(message).toBe("Please select a rating");

})





