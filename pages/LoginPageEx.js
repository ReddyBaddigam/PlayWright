class LoginPageEX {
  constructor(page) {
    this.page = page;
    this.usernameField = page.locator('#username');
    this.passwordField = page.locator('#password');
    this.loginButton = page.locator('#loginBtn');
    this.dashboardHeader = page.locator('h1');
  }

  async goto() {
    await this.page.goto('https://example.com/login');
  }

  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

  async verifyDashboard() {
    await expect(this.dashboardHeader).toHaveText('Dashboard');
  }
}
module.exports = { LoginPageEX };
