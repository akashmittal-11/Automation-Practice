exports.CheckoutPage = class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstName = "#billing_first_name";
    this.lastName = "#billing_last_name";
    this.companyName = "#billing_company";
    this.emailAddress = "#billing_email";
    this.phoneNumber = "#billing_phone";
    this.countryDropdown = "#select2-chosen-1";
    this.countrySearchBar = "#s2id_autogen1_search";
    this.countryDropdownList = "#select2-results-1 li";
    this.address1 = "#billing_address_1";
    this.address2 = "#billing_address_2";
    this.city = "#billing_city";
    this.stateDropdown = "#select2-chosen-2";
    this.stateSearchBar = "#s2id_autogen2_search";
    this.stateDropdownList = "#select2-results-2 li";
    this.postCodeField = "#billing_postcode";
    this.comments = "#order_comments";
    this.codCheckbox = "//input[@id='payment_method_cod']";
    this.placeOrderBtn = "#place_order";
    this.thankYouMsg = "//p[contains(@class,'thankyou')]";
  }

  async fillBillingDetails(
    name,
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
    comments
  ) {
    await this.page.locator(this.firstName).fill(name);
    await this.page.locator(this.lastName).fill(lastName);
    await this.page.locator(this.companyName).fill(companyName);
    await this.page.locator(this.emailAddress).fill(emailAddress);
    await this.page.locator(this.phoneNumber).fill(phoneNumber);
    await this.page.locator(this.countryDropdown).click();
    await this.page.waitForSelector(this.countrySearchBar);
    await this.page.locator(this.countrySearchBar).fill(countryName);
    await this.page.waitForSelector("#select2-results-1 li");
    const countries = await this.page.$$(this.countryDropdownList);
    for(let country of countries){
        const name = await country.textContent();
        if(name===countryName){
            await country.click();
        }
    }
    await this.page.locator(this.address1).fill(address1);
    await this.page.locator(this.address2).fill(address2);
    await this.page.locator(this.city).fill(city);
    await this.page.locator(this.stateDropdown).click();
    await this.page.waitForSelector(this.stateSearchBar);
    await this.page.locator(this.stateSearchBar).fill(state);
    const states = await this.page.$$(this.stateDropdownList);
    for(let stateName of states){
        const name = await stateName.textContent();
        if(name === state){
        await stateName.click();
        }
    }
    await this.page.locator(this.postCodeField).fill(postCode);
    await this.page.locator(this.comments).fill(comments);
    await this.page.waitForSelector(this.codCheckbox);
    await this.page.locator(this.codCheckbox).click();
  }

  async clickOnPlaceOrder(){
    await this.page.waitForSelector(this.placeOrderBtn);
    await this.page.locator(this.placeOrderBtn).click();
  }

  async getThankYouMessage(){
    await this.page.waitForSelector(this.thankYouMsg);
    const message = await this.page.locator(this.thankYouMsg).textContent();
    console.log("Message is: ",message);
    return message;
  }
};
