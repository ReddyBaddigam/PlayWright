exports.HomePage =
class {
  constructor(page) {
    this.page = page;
    this.productList = "//*[@id='tbodyid']/div/div/div/h4/a";   
    this.addToCartBtn = ".btn.btn-success.btn-lg";              
    this.cart = "#cartur";                                      
  }

  async addToCart(productName) {
    // click product by its name text
    await this.page.locator(this.productList, { hasText: productName }).click();

    // handle alert once
    this.page.once("dialog", async dialog => {
      if (dialog.message().includes("added")) {
        await dialog.accept();
      }
    });

    // click "Add to cart"
    await this.page.locator(this.addToCartBtn).click();
  }

  async gotoCart() {
    await this.page.locator(this.cart).click();
  }
}
