const { count } = require("console");

exports.Shop = class Shop {
  constructor(page) {
    this.page = page;
    this.shopLink = "li[id='menu-item-40'] a";
    this.products = "ul[class='products masonry-done'] li h3";
    this.categories = "ul[class='product-categories'] li a";
    this.productsCount = "//ul[@class='product-categories']/li/span";
    this.addToBasketButtons =
      "ul[class='products masonry-done'] li a[rel='nofollow']";
    this.viewBasket = "a[title='View Basket']";
    this.slider = "(//span[contains(@class,'ui-slider-handle')])[2]";
    this.filterButton = "button[type='submit']";
    this.productPrices = "span[class='price']";
    this.fromPrice = "div[class='price_label'] span[class='from']";
    this.toPrice = "div[class='price_label'] span[class='to']";
    this.sortDropdown = ".orderby";
    this.dropdownOptions = ".orderby option";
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

  async AddProductsToTheCart(ProductNames) {
    let found = 0;

    await this.page.waitForSelector(this.products);
    const products = await this.page.locator(this.products);
    const productCount = await products.count();
    console.log("product count is:", productCount);

    for (let productName of ProductNames) {
      console.log("product name is: ", productName);

      for (let i = 0; i < productCount; i++) {
        const name = await this.page
          .locator(this.products)
          .nth(i)
          .textContent();
        console.log("product name : ", name);

        if (name === productName) {
          found++;
          await this.page.locator(this.addToBasketButtons).nth(i).click();
          await this.page.waitForTimeout(1999);
        }
      }
    }

    console.log("final found count is: ", found);
    await this.page.waitForSelector(this.viewBasket);
    const viewBasket = await this.page.locator(this.viewBasket).count();
    console.log("view basket buttons are: ", viewBasket);
    return {
      viewBasket,
      found,
    };
  }

  async updateSlider() {
    await this.page.waitForTimeout(3999);
    const slider = await this.page.locator(this.slider); // handle locator

    // Get current slider position
    const box = await slider.boundingBox();
    console.log("box value is: ", box);

    // Move slider 50px to the right
    await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await this.page.mouse.down();
    await this.page.waitForTimeout(3999);
    await this.page.mouse.move(box.x - 100, box.y + box.height / 2, {
      steps: 5,
    });
    await this.page.mouse.up();
    await this.page.waitForTimeout(3999);
  }

  async clickOnFilterButton() {
    await this.page.waitForTimeout(999);
    await this.page.locator(this.filterButton).click();
  }

  async getProductPrice() {
    let found = false;
    await this.page.waitForSelector(this.toPrice);
    const toPrice = await this.page.locator(this.toPrice).textContent();
    const fromPrice = await this.page.locator(this.fromPrice).textContent();
    console.log("To price is: ", toPrice);
    console.log("From price is: ", fromPrice);
    await this.page.waitForSelector(this.productPrices);
    const prices = await this.page.$$(this.productPrices);
    const length = await prices.length;
    console.log("lenght is: ", length);
    let i = 1;
    for (let p of prices) {
      const price = await p.textContent();
      console.log(`${i}price of the product is: `, price);
      i++;
      console.log("Result is: ", price >= fromPrice && price <= toPrice);

      if (price >= fromPrice && price <= toPrice) {
        console.log("Results are correct");
        found = true;
      } else {
        return found;
      }
    }
    return found;
  }

  async sortProductList() {
    let found = false;

    await this.page.waitForSelector(this.sortDropdown);
    const dropdown = await this.page.locator(this.sortDropdown);
    const dropdownOptions = await this.page.locator(this.dropdownOptions);
    const optionsCount = await dropdownOptions.count();
    console.log("total options are: ", optionsCount);

    const expectedParams = {
      "Sort by popularity": "orderby=popularity",
      "Sort by average rating": "orderby=rating",
      "Sort by newness": "orderby=date",
      "Sort by price: low to high": "orderby=price",
      "Sort by price: high to low": "orderby=price-desc",
    };

    for (let i = 1; i < optionsCount; i++) {
      const option = await dropdownOptions.nth(i).textContent();
      console.log("To Select Option is: ", option);
      await dropdown.selectOption({ index: i });
      await this.page.waitForTimeout(1999);
      console.log("Selected Option is: ", option);
      let currentUrl = await this.page.url();
      console.log("current url is: ", currentUrl);
      let results = currentUrl.includes(expectedParams[option]);

      if (results) {
        found = true;
      } else {
        return found;
      }
    }
    return found;
  }
};
