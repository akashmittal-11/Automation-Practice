exports.Shop = class Shop {
  constructor(page) {
    this.page = page;
    this.shopLink = "li[id='menu-item-40'] a";
    this.products = "ul[class='products masonry-done'] li h3";
    this.categories = "ul[class='product-categories'] li a";
    this.productsCount = "//ul[@class='product-categories']/li/span";
  }

  async clickOnShopLink() {
    await this.page.locator(this.shopLink).click();
  }

  async selectProduct(name) {
    await this.page.waitForSelector(this.products);
    const products = await this.page.$$(this.products);
    const length = await products.length;
    console.log("length is: ", length);
    for (let product of products) {
      const productName = await product.textContent();
      console.log("Product Name is: ", productName);

      if (productName.includes(name)) {
        await product.click();
        break;
      }
    }
  }

  async selectCategory(name) {
    await this.page.waitForSelector(this.categories);
    const categories = await this.page.$$(this.categories);
    for (let category of categories) {
      const categoryName = await category.textContent();

      if (categoryName.includes(name)) {
        await category.click();
        break;
      }
    }
  }

  async getProductsCountFromCategories(name) {
    await this.page.waitForSelector(this.categories);
    const categories = await this.page.locator(this.categories);
    const count = await categories.count();
    console.log("count is: ", count);

    for (let i = 0; i < count; i++) {
      const categoryName = await this.page
        .locator(this.categories)
        .nth(i)
        .textContent();
      console.log("Category name is:", categoryName);

      if (categoryName === name) {
        const productCount = await this.page
          .locator(this.productsCount)
          .nth(i)
          .textContent();
        await this.page.locator(this.categories).nth(i).click();
        // let num = parseInt(productCount);
        let num = parseInt(productCount.replace(/[()]/g, ""));

        console.log(num);
        return num;
      }
    }
  }

  async getProductsCountOnPage() {
    await this.page.waitForSelector(this.products);
    const products = await this.page.$$(this.products);
    const length = await products.length;
    console.log("length is: ", length);
    return length;
  }
};
