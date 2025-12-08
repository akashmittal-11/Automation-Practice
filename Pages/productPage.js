exports.ProductPage = class ProductPage {
  constructor(page) {
    this.page = page;
    this.productHead = "h1";
    this.addToBasketBtn = "button[type='submit']";
    this.successMsg = ".woocommerce-message";
    this.quantityField = "input[title='Qty']";
    this.descriptionTab = "a[href='#tab-description']";
    this.reviewTab = "a[href='#tab-reviews']";
    this.descriptionHeading = "#tab-description h2";
    this.reviewHeading = "#comments h2";
    this.commentField = "#comment";
    this.submitBtn = "#submit";
    this.stars = ".stars span a";
    this.reviews = ".description p";
  }

  async getProductHeading() {
    await this.page.waitForSelector(this.productHead);
    const head = await this.page.locator(this.productHead).textContent();
    return head;
  }

  async clickOnAddToBasketButton() {
    await this.page.waitForSelector(this.addToBasketBtn);
    await this.page.locator(this.addToBasketBtn).click();
  }

  async getSuccessMsg() {
    await this.page.waitForSelector(this.successMsg);
    const successMsg = await this.page.locator(this.successMsg).textContent();
    return successMsg;
  }

  async updateQuantity(quantity) {
    await this.page.waitForSelector(this.quantityField);
    await this.page.locator(this.quantityField).fill(quantity);
  }

  async clickOnDescriptionTab() {
    await this.page.waitForSelector(this.descriptionTab);
    await this.page.locator(this.descriptionTab).click();
  }

  async getProductDescriptionHeading() {
    await this.page.waitForSelector(this.descriptionHeading);
    const head = await this.page.locator(this.descriptionHeading).textContent();
    return head;
  }

  async clickOnReviewTab() {
    await this.page.waitForSelector(this.reviewTab);
    await this.page.locator(this.reviewTab).click();
  }

  async getReviewHeading() {
    await this.page.waitForSelector(this.reviewHeading);
    const head = await this.page.locator(this.reviewHeading).textContent();
    return head;
  }

  async selectStar(star) {
    await this.page.waitForSelector(this.stars);
    const stars = await this.page.locator(this.stars);
    console.log("total stars are: ", await stars.count());
    await stars.nth(star).click();
  }

  async enterReview(review) {
    await this.page.locator(this.commentField).fill(review);
  }

  async clickOnSubmitBtn() {
    await this.page.locator(this.submitBtn).click();
    await this.page.waitForTimeout(2999);
  }

  async getAddedReviews(review) {
    let found = false;
    const reviews = await this.page.$$(this.reviews);
    for (let r of reviews) {
      const addedReview = await r.textContent();
      if (addedReview === review) {
        console.log("Match Found");
        found = true;
        break;
      }
    }
    return found;
  }

  async submitComment() {


    let message;
    await this.page.on('dialog',async dialog=>{

    message = dialog.message();
    console.log('Message is: ',message);
    dialog.accept();
    
})

await this.page.locator(this.submitBtn).click();
await this.page.waitForTimeout(999);
console.log('Message is: ',message);
return message;
  }

};
