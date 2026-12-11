import {Page,Locator} from "@playwright/test";

export class createAccount{

    Page:Page;
    accountNameField:Locator;
    createAccountButton:Locator;

    constructor(Page:Page){
    this.Page=Page;
    this.accountNameField=this.Page.locator("//input[@name='accountName']");
    this.createAccountButton=this.Page.locator("//input[@type='submit']");
}
async createAccount(){
    await this.accountNameField.fill("Jyothi");
    await this.createAccountButton.click();
}
}