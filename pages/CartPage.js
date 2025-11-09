// CartPage.js
exports.CartPage =
class CartPage {
  constructor(page) {
    this.page = page;
    this.cartPage = "//tbody[@id='tbodyid']/tr/td[2]";
  }

  productIncartPage(productName) {
    // return the Locator so expect() can work
    return this.page.locator(this.cartPage, { hasText: productName });
  }
}
