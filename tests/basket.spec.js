import { test, expect } from "@playwright/test";
import { MyAccount } from "../Pages/myAccount";
import { BasketPage } from "../Pages/basket";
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
  await basketPage.clickOnBasketLink();
//   const url = page.url();
//   expect(url).toContain("basket");
});

test("Verify that the columns and rows are displayed in the table", async ({
  page,
}) => {
  const basketPage = new BasketPage(page);
  const {message,data} = await basketPage.getProductsFromTheBasket();
  console.log('Status is: ',message)

  if(data){
    expect(message).toBe("Data Fetched!!")
  }
  else{
    expect(message).toBe("Cart is Empty!!")
  }
});

test("Remove Item from the cart", async ({ page }) => {
  const basketPage = new BasketPage(page);
  const productName = "Android Quick Start Guide";
  const found = await basketPage.removeProductFromTheBasket(productName);
  console.log("Found is: ", found);
    expect(found).toBeTruthy();
    const msg = await basketPage.getSuccessMsg();
    const expectedMsg = `${productName} removed. Undo?`;
    expect(msg).toBe(expectedMsg);
});

test("Update the quantity of the product in the basket", async ({ page }) => {
  const basketPage = new BasketPage(page);
  const productName = "Thinking in HTML";
  const random = Math.floor(Math.random() * 100);
  const quantity = random.toString();
  const found = await basketPage.updateQunatity(productName, quantity);
  console.log("Found is: ", found);
  expect(found).toBeTruthy();
  const msg = await basketPage.getSuccessMsg();
  const expectedMsg = `Basket updated.`;
  expect(msg).toBe(expectedMsg);
});
