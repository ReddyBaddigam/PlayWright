import {test , expect} from '@playwright/test';
import { LoinBlaze } from '../pages/LoginBlaze';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test("Blaze login", async ({ page }) => {
  const LogInPage = new LoinBlaze(page);
  await LogInPage.gotoLogInPage();
  await LogInPage.LogInPage("bmreddy", "Reddy@9502");

  const home = new HomePage(page);
  await home.addToCart("Nokia lumia 1520");
  await home.gotoCart();

  const cart = new CartPage(page);
  await expect(cart.productIncartPage("Nokia lumia 1520")).toBeVisible();
});
