exports.MyAccount = class MyAccount {
  constructor(page) {
    this.page = page;
    this.myAccountLink = 'li[id="menu-item-50"] a';
    this.logoutBtn = "//a[normalize-space()='Logout']";
    this.inputField =
      "//div[@id='customer_login']//input[contains(@class,'woocommerce-Input')]";
    this.errorMsg = "ul[class='woocommerce-error'] li";
  }

  async clickOnMyAccountTab() {
    await this.page.locator(this.myAccountLink).click();
    const url = await this.page.url();
    console.log(url);
    return url;
  }

  async enterCredentials(action, email, password) {
    let i;
    let j;

    if (action === "Login") {
      i = 0; //email
      j = 1; //password
      await this.page.locator(this.inputField).nth(i).fill(email);
      await this.page.locator(this.inputField).nth(j).fill(password);
    } else if (action === "Login with Email") {
      i = 0;
      await this.page.locator(this.inputField).nth(i).fill(email);
    } else if (action === "Login with Password") {
      i = 1;
      await this.page.locator(this.inputField).nth(i).fill(password);
    } else if (action === "Register") {
      i = 3;
      j = 4;
      await this.page.locator(this.inputField).nth(i).fill(email);
      await this.page.locator(this.inputField).nth(j).fill(password);
      await this.page.waitForTimeout(2999);
      await this.page.locator("//input[@name='register']").click();
      await this.page.waitForTimeout(999);
    } else if (action === "Register with email") {
      i = 3;
      await this.page.locator(this.inputField).nth(i).fill(email);
      await this.page.waitForTimeout(2999);
      await this.page.locator("//input[@name='register']").click();
      await this.page.waitForTimeout(999);
    } else if (action === "Register with password") {
      i = 4;
      await this.page.locator(this.inputField).nth(i).fill(email);
      await this.page.waitForTimeout(2999);
      await this.page.locator("//input[@name='register']").click();
      await this.page.waitForTimeout(999);
    }
  }

  async clickOnButton(buttonName) {
    const button = `input[name='${buttonName}']`;
    await this.page.locator(button).click();
  }

  async isLogoutLinkDisplayed() {
    const logout = await this.page.locator(this.logoutBtn).isVisible();
    return logout;
  }

  async getErrorMsg() {
    await this.page.waitForSelector(this.errorMsg);
    const error = await this.page.locator(this.errorMsg).textContent();
    return error;
  }
};
