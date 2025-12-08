import{test,expect}from '@playwright/test';
import { MyAccount } from '../Pages/myAccount';
import { Shop } from '../Pages/shop';
const data = require('../package.json');
const username = data.username;
const password = data.password;
const link = data.url;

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

test('Select Product from the shop page',async({page})=>{
const shop = new Shop(page);
    await shop.selectProduct('HTML5 Forms'); 
    const url = page.url();
expect(url).toContain('html5-forms')

})

test ('Select Category',async({page})=>{
const shop = new Shop(page);
    await shop.selectCategory('selenium'); 
    const url = await page.url();
expect(url).toContain('selenium')

})

test('Check category and product count',async({page})=>{
const shop = new Shop(page);
const productCountFromCategory = await shop.getProductsCountFromCategories('selenium');
const productCountOnPage = await shop.getProductsCountOnPage();
expect(productCountFromCategory).toBe(productCountOnPage);
})

test('Add Multiple Products to the cart',async({page})=>{
    const shop = new Shop(page);
    const productNames = ['Android Quick Start Guide','Mastering JavaScript','Selenium Ruby'];
    const {viewBasket,found} = await shop.AddProductsToTheCart(productNames);
    expect(viewBasket).toBe(found);
})

test('Add Single Product to the Cart',async({page})=>{
    const shop = new Shop(page);
    const productNames = ['Selenium Ruby'];
    const {viewBasket,found} = await shop.AddProductsToTheCart(productNames);
    expect(viewBasket).toBe(found);
})

test('Apply Price Range Filters',async({page})=>{
    const shop = new Shop(page);
    
    await shop.updateSlider();
    await shop.clickOnFilterButton();
    const found = await shop.getProductPrice();
    expect(found).toBeTruthy();
})

test.only('Sort Product Listing',async({page})=>{
    const shop = new Shop(page);
    
   const found =  await shop.sortProductList();
   expect(found).toBeTruthy();
})

