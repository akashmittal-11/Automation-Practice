import { test, expect } from "@playwright/test";
import { MyAccount } from "../Pages/myAccount";
const data = require("../package.json");
const username = data.username;
const password = data.password;

test.beforeEach("Open URL", async ({ page }) => {
  await page.goto(data.url, { waitUntil: "load" });
});

test.describe("@Login Test Cases", async () => {
  test("Login with valid credentials", async ({ page }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
  });
  test("Verify that user is not able to login with invalid credentials", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    const invalidUsername = "invalidusername";
    const password = "password";
    await myAccount.enterCredentials("Login", invalidUsername, password);
    await myAccount.clickOnButton("login");
    const actualError = await myAccount.getErrorMsg();
    const expectedError = `The username ${invalidUsername} is not registered on this site. If you are unsure of your username, try your email address instead.`;
    expect(actualError).toContain(expectedError);
  });

  test("Verify that user is not able to login with invalid password", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    const password = "password";
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const actualError = await myAccount.getErrorMsg();
    const expectedError = `The password you entered for the username ${username} is incorrect.`;
    expect(actualError).toContain(expectedError);
  });

  test("Verify that user is not able to login without entering credentials", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.clickOnButton("login");
    const actualError = await myAccount.getErrorMsg();
    const expectedError = "Username is required.";
    expect(actualError).toContain(expectedError);
  });

  test("Verify that user is not able to login without entering email", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login with Password", "", password);
    await myAccount.clickOnButton("login");
    const actualError = await myAccount.getErrorMsg();
    const expectedError = "Username is required.";
    expect(actualError).toContain(expectedError);
  });

  test("Verify that user is not able to login without entering password", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login with Email", username, "");
    await myAccount.clickOnButton("login");
    const actualError = await myAccount.getErrorMsg();
    const expectedError = "Password is required.";
    expect(actualError).toContain(expectedError);
  });
});

test.describe("@Register Test Cases", async () => {
  test("Register User With Valid Details", async ({ page }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    const randomString = `${Math.random().toString(36).substring(2, 10)}`;
    const email = `user_${randomString}@test.com`;
    const pass = `Hosting@${randomString}$$`;
    await myAccount.enterCredentials("Register", email, pass);
    await myAccount.clickOnButton("register");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
  });

  test("Verify that user is not able to register without entering details", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.clickOnButton("register");
    const error = await myAccount.getErrorMsg();
    expect(error).toContain("Please provide a valid email address");
  });

  test("Verify that user is not able to register without password", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials(
      "Register with email",
      "testaccount@mail.com"
    );
    await myAccount.clickOnButton("register");
    const error = await myAccount.getErrorMsg();
    expect(error).toContain("Please enter an account password.");
  });

  test("Verify that user is not able to register without email", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    const randomString = `${Math.random().toString(36).substring(2, 10)}`;
    const pass = `Hosting@${randomString}$$`;
    await myAccount.enterCredentials("Register with password", "", pass);
    await myAccount.clickOnButton("register");
    const error = await myAccount.getErrorMsg();
    expect(error).toContain("Please provide a valid email address.");
  });

  test("Verify that user is not able to register with existed email", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    const email = "testaccount@mailinator.com";
    const password = "Hosting@123";
    await myAccount.enterCredentials("Register", email, password);
    await myAccount.clickOnButton("register");
    const error = await myAccount.getErrorMsg();
    expect(error).toContain(
      "An account is already registered with your email address. Please login."
    );
  });
});

test.describe("@Orders Page", async () => {
  test("Verify that orders link is working", async ({ page }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
    const link = "Orders";
    const pageUrl = await myAccount.clickOnSideBarLink(link);
    expect(pageUrl).toContain("orders");
  });

  test("Verify that orders are displayed in the table", async ({ page }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
    const link = "Orders";
    const pageUrl = await myAccount.clickOnSideBarLink(link);
    expect(pageUrl).toContain("orders");
    await myAccount.getOrderTable();
  });

  test("Verify that user is able to check the order details", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
    const link = "Orders";
    const pageUrl = await myAccount.clickOnSideBarLink(link);
    expect(pageUrl).toContain("orders");
    await myAccount.getOrderTable();
    const orderDate = "December 4, 2025";
    await myAccount.clickOnViewButton(orderDate);
  });

  test("Verify that user is able to check the order from Order ID", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
    const link = "Orders";
    const pageUrl = await myAccount.clickOnSideBarLink(link);
    expect(pageUrl).toContain("orders");
    await myAccount.getOrderTable();
    const orderID = "31796";
    const selectOrderID = `#${orderID}`;
    await myAccount.selectOrderID(selectOrderID);
    expect(page.url()).toContain(orderID);
  });

  test("Verify that the order price is correctly displayed on both pages", async ({
    page,
  }) => {
    const myAccount = new MyAccount(page);
    const URL = await myAccount.clickOnMyAccountTab();
    expect(URL).toContain("my-account");
    await myAccount.enterCredentials("Login", username, password);
    await myAccount.clickOnButton("login");
    const btn = await myAccount.isLogoutLinkDisplayed();
    expect(btn).toBeTruthy();
    const link = "Orders";
    const pageUrl = await myAccount.clickOnSideBarLink(link);
    expect(pageUrl).toContain("orders");
    await myAccount.getOrderTable();
    const orderID = "31796";
    const selectOrderID = `#${orderID}`;
    const productPrice = await myAccount.checkProductPriceOnOrdersPage(
      selectOrderID
    );
    await myAccount.selectOrderID(selectOrderID);
    expect(page.url()).toContain(orderID);
    const totalPrice = await myAccount.checkProductPriceOnOrdersDetailsPage();
    expect(productPrice).toBe(totalPrice);
  });
});

test("Verify that Downloads link is working", async ({ page }) => {
  const myAccount = new MyAccount(page);
  const URL = await myAccount.clickOnMyAccountTab();
  expect(URL).toContain("my-account");
  await myAccount.enterCredentials("Login", username, password);
  await myAccount.clickOnButton("login");
  const btn = await myAccount.isLogoutLinkDisplayed();
  expect(btn).toBeTruthy();
  const link = "Downloads";
  const pageUrl = await myAccount.clickOnSideBarLink(link);
  expect(pageUrl).toContain("downloads");
});

test("Verify that Address link is working", async ({ page }) => {
  const myAccount = new MyAccount(page);
  const URL = await myAccount.clickOnMyAccountTab();
  expect(URL).toContain("my-account");
  await myAccount.enterCredentials("Login", username, password);
  await myAccount.clickOnButton("login");
  const btn = await myAccount.isLogoutLinkDisplayed();
  expect(btn).toBeTruthy();
  const link = "Addresses";
  const pageUrl = await myAccount.clickOnSideBarLink(link);
  expect(pageUrl).toContain("address");
});

test("Verify that Account Details link is working", async ({ page }) => {
  const myAccount = new MyAccount(page);
  const URL = await myAccount.clickOnMyAccountTab();
  expect(URL).toContain("my-account");
  await myAccount.enterCredentials("Login", username, password);
  await myAccount.clickOnButton("login");
  const btn = await myAccount.isLogoutLinkDisplayed();
  expect(btn).toBeTruthy();
  const link = "Account Details";
  const pageUrl = await myAccount.clickOnSideBarLink(link);
  expect(pageUrl).toContain("account");
});
