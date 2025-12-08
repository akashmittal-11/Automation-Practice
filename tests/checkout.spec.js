import { test, expect } from "@playwright/test";
import { CheckoutPage } from "../Pages/checkout";
import { BasketPage } from "../Pages/basket";
import { Shop } from "../Pages/shop";
import { ProductPage } from "../Pages/productPage";
import { MyAccount } from "../Pages/myAccount";
const data = require("../package.json");
const link = data.url;
const username = data.username;
const password = data.password;

test.beforeEach("Login and Redirected to the basket page", async ({ page }) => {
  const myAccount = new MyAccount(page);
  const basketPage = new BasketPage(page);
  await page.goto(link, { waitUntil: "load" });
  const myAccountPage = await myAccount.clickOnMyAccountTab();
  expect(myAccountPage).toContain("my-account");
  await myAccount.enterCredentials("Login", username, password);
  await myAccount.clickOnButton("login");
  const btn = await myAccount.isLogoutLinkDisplayed();
  expect(btn).toBeTruthy();
  //   await basketPage.clickOnBasketLink();
  //   const url = page.url();
  //   expect(url).toContain("basket");
});

test("Place A New Order", async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  const basketPage = new BasketPage(page);
  const shopPage = new Shop(page);
  const productPage = new ProductPage(page);
  const firstName = 'Test';
  const lastName = 'User';
  const companyName = 'Test Company';
  const emailAddress = 'testuser@mail.com';
  const phoneNumber = '12365478820';
  const countryName = 'India';
  const address1 = 'Sector 68';
  const address2 = 'Mohali';
  const city = "Chandigarh";
  const state = "Punjab";
  const postCode = "160022";
  const comment = "This is the test comment";



  await shopPage.clickOnShopLink();
  const productNames = ['Android Quick Start Guide','Mastering JavaScript','Selenium Ruby'];
  await shopPage.AddProductsToTheCart(productNames);
  await basketPage.clickOnBasketLink();
  await basketPage.clickOnProceedToCheckoutBtn();
  await checkoutPage.fillBillingDetails(
    firstName,
    lastName,
    companyName,
    emailAddress,
    phoneNumber,
    countryName,
    address1,
    address2,
    city,
    state,
    postCode,
    comment
  );
  await checkoutPage.clickOnPlaceOrder();
  const message = await checkoutPage.getThankYouMessage();
  expect(message).toBe('Thank you. Your order has been received.')
});
