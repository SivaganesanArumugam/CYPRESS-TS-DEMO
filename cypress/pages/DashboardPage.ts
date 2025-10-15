import BasePage from "./BasePage";

class DashboardPage extends BasePage {
    private flashMessage = "#flash";
    private logoutButton = ".button.secondary.radius";
    private urlPath = "/secure";

    public getFlashMessage()
    {
        return super.getElement(this.flashMessage);
    }

    public logout() : void{
        super.clickElement(this.logoutButton);
    }

    public getDashboardUrl() : string {
        return this.urlPath;
    }
}

export default new DashboardPage();