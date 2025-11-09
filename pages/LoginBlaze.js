exports.LoinBlaze =
class{

    constructor(page){
        this.page=page;
        this.loginLink="#login2";
        this.userNameInput="#loginusername";
        this.passwordInput="#loginpassword";
        this.loginButton="button[onclick='logIn()']";

    }

    async gotoLogInPage(){
        await this.page.goto("https://www.demoblaze.com/");
    }

    async LogInPage(username,password){
        await this.page.locator(this.loginLink).click();
        await this.page.locator(this.userNameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    }

}

