exports.MyAccount = class MyAccount {
  constructor(page) {
    this.page = page;
    this.myAccountLink = 'li[id="menu-item-50"] a';
    this.logoutBtn = "//a[normalize-space()='Logout']";
    this.inputField =
      "//div[@id='customer_login']//input[contains(@class,'woocommerce-Input')]";
    this.errorMsg = "ul[class='woocommerce-error'] li";
    this.ordersTable = ".woocommerce-MyAccount-orders";
    this.tableColumns = "thead th";
    this.tableRows = "tbody tr";
    this.viewBtn = "//a[text()='View']";
    this.orderIDs = "tbody tr td[class='order-number'] a";
    this.productPrice = ".woocommerce-Price-amount";
    this.orderDetailsTable = ".shop_table.order_details";
    this.orderDetailsRows = "tfoot";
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

  async clickOnSideBarLink(linkName) {
    const link = `//a[normalize-space()='${linkName}']`;
    await this.page.waitForSelector(link);
    await this.page.locator(link).click();
    return await this.page.url();
  }

  async getOrderTable() {
    await this.page.waitForSelector(this.ordersTable);

    const table = await this.page.locator(this.ordersTable);
    const rows = await table.locator(this.tableRows);
    const columns = await table.locator(this.tableColumns);
    const rowsCount = await rows.count();
    const columnCount = await columns.count();
    console.log(
      "Number of columns are ",
      columnCount,
      "and number of rows are ",
      rowsCount
    );
  }

  async clickOnViewButton(orderDate) {
    await this.page.waitForSelector(this.ordersTable);

    const table = await this.page.locator(this.ordersTable);
    const rows = await table.locator(this.tableRows);

    const matchedRow = rows.filter({
      has: await this.page.locator("td"),
      hasText: orderDate,
    });

    await matchedRow.locator(this.viewBtn).nth(0).click();
    await this.page.waitForTimeout(2999);
  }

  async selectOrderID(orderID) {
    await this.page.waitForSelector(this.ordersTable);

    const IDs = await this.page.$$(this.orderIDs);

    for (let ID of IDs) {
      const order = await ID.textContent();
      this.order = order.trim();

      if (this.order == orderID) {
        await ID.click();
      }
    }
  }

  async checkProductPriceOnOrdersPage(orderID) {
    await this.page.waitForSelector(this.ordersTable);

    const table = await this.page.locator(this.ordersTable);
    const rows = await table.locator(this.tableRows);

    const matchedRow = rows.filter({
      has: await this.page.locator("td"),
      hasText: orderID,
    });

    const price = await matchedRow.locator(this.productPrice).textContent();
    console.log(`Price of the product of ${orderID} is ${price}`);
    await this.page.waitForTimeout(2999);
    return price;
  }

  async checkProductPriceOnOrdersDetailsPage() {
    const matchedRow = this.page.locator(
      "//tr[th[normalize-space()='Total:']]"
    );

    console.log("count of matched row:", await matchedRow.count());
    const totalPrice = await matchedRow.locator("td").textContent();

    this.totalPrice = totalPrice.trim();

    console.log("Total Price is:", this.totalPrice);

    return this.totalPrice;
  }
};
