import { Locator,Page } from "@playwright/test";

export class MyAccountspage{
Page:Page;
createAccountLink:Locator;

constructor(Page:Page){

    this.Page=Page;
    this.createAccountLink=this.Page.getByRole("link",{name:"Create Account"});
}
async clickCreateAccount(){
     this.createAccountLink.click();
}
}