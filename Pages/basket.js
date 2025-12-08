exports.BasketPage = class BasketPage {
  constructor(page) {
    this.page = page;
    this.basketLink = "#wpmenucartli a";
    this.basketTable = "(//table[contains(@class,'shop_table')])[1]";
    this.tableColumns = "thead th";
    this.tableRows = "tbody tr[class='cart_item']";
    this.itemRemoveIcons = "td[class='product-remove'] a";
    this.couponField = "#coupon_code";
    this.applyCouponBtn = "input[value='Apply Coupon']";
    this.updateBasketBtn = "input[value='Update Basket']";
    this.quantityField = ".quantity input";
    this.proceedToCheckout = ".wc-proceed-to-checkout a";
    this.productNames = "tbody tr .product-name";
    this.successMsg = ".woocommerce-message";
  }

  async clickOnBasketLink() {
    await this.page.waitForSelector(this.basketLink);
    await this.page.locator(this.basketLink).click();
  }

  async getProductsFromTheBasket() {
    let data = false;
    const currentUrl = await this.page.url();
    if (currentUrl.includes("shop")) {
      const message = "Cart is Empty!!";
      data = false;
      return { message, data };
    } else {
      const table = await this.page.locator(this.basketTable);
      const columns = await table.locator(this.tableColumns);
      const rows = await table.locator(this.tableRows);
      console.log("Total Columns are : ", await columns.count());
      console.log("Total Rows are : ", await rows.count());
      const productNames = await this.page.$$(this.productNames);
      for (let names of productNames) {
        const product_Name = await names.textContent();
        console.log("Product Name is: ", product_Name);
      }

      const message = "Data Fetched!!";
      data == true;
      return { message, data };
    }
  }

  async removeProductFromTheBasket(productName) {
    let found = false;
    let pro_Name = "";
    const table = await this.page.locator(this.basketTable);
    const rows = await table.locator(this.tableRows);

    const productNames = await this.page.$$(this.productNames);

    for (let names of productNames) {
      const product_Name = await names.textContent();
      console.log("Product Name is: ", product_Name);
      pro_Name = product_Name.trim();
      console.log("Product Name after trim is: ", pro_Name);

      if (pro_Name === productName) {
        const MatchedRow = rows.filter({
          has: this.page.locator("td"),
          hasText: productName,
        });

        found = true;
        await MatchedRow.locator(this.itemRemoveIcons).click();
        return found;
      }
    }
    return found;
  }

  async updateQunatity(productName, quantity) {
    let found = false;
    let pro_Name = "";
    const table = await this.page.locator(this.basketTable);
    const rows = await table.locator(this.tableRows);

    const productNames = await this.page.$$(this.productNames);

    for (let names of productNames) {
      const product_Name = await names.textContent();
      console.log("Product Name is: ", product_Name);
      pro_Name = product_Name.trim();
      console.log("Product Name after trim is: ", pro_Name);

      if (pro_Name === productName) {
        const matchedRow = await rows.filter({
          has: this.page.locator("td"),
          hasText: productName,
        });
        found = true;
        await matchedRow.locator(this.quantityField).fill(quantity);
        await this.page.waitForSelector(this.updateBasketBtn);
        await this.page.locator(this.updateBasketBtn).click();
        return found;
      }
    }
    return found;
  }

  async getSuccessMsg() {
    await this.page.waitForSelector(this.successMsg);
    const message = await this.page.locator(this.successMsg).textContent();
    const actualMsg = message.trim();
    console.log("msg is: ", actualMsg);
    return actualMsg;
  }

  async clickOnProceedToCheckoutBtn(){
    await this.page.waitForSelector(this.proceedToCheckout);
    await this.page.locator(this.proceedToCheckout).click();
  }
};
