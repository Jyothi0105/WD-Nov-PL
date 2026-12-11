import {Page,Locator} from "@playwright/test";

export class CreateLeadPage{

    Page:Page;
    cNameField:Locator;
    fNameField:Locator;
    lNameField:Locator;
    submitButton:Locator;

    constructor (Page:Page){
    this.Page=Page;
    this.cNameField=this.Page.locator("#createLeadsForm_companyName");
    this.fNameField=this.Page.locator("#createLeadsForm_firstName");
    this.lNameField=this.Page.locator("#createLeadsForm=lastName");   
    this.submitButton=this.Page.locator("//input[@name='submitButton']");
    }
    async CreateLead(){
    await this.cNameField.fill("Testleaf");
    await this.fNameField.fill("Vineeth");
    await this.lNameField.fill("Rajendran");
    await this.submitButton.click();
    }
}