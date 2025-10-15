import BasePage from "./BasePage";
import { user } from "../types/users";

class LoginPage extends BasePage {
    private usernameInput = '#username';
    private passwordInput = '#password';
    private flashMessage = "#flash";
    private loginButton = 'button[type="submit"]';

    private urlPath = '/login';

    open() {
        super.visit('/login'); //relative URL works with baseUrl
    }

    public login(user: user) {
        super.typeText(this.usernameInput, user.username);
        super.typeText(this.passwordInput, user.password);
        super.clickElement(this.loginButton);
    }

    public getFlashMessage()
    {
        return super.getElement(this.flashMessage);
    }

    enterUsername(username: string) {
        super.typeText(this.usernameInput, username);
    }

    enterPassword(password: string) {
        super.typeText(this.passwordInput, password);
    }


    submit() {
        super.clickElement(this.loginButton);
    }

    getLoginPageUrl()
    {
        return this.urlPath;
    }
}

export default new LoginPage();