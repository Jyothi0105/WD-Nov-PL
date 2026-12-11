import {Page,Locator} from "@playwright/test";

export class Welcomepage{
    click() {
        throw new Error("Method not implemented.");
    }
 Page:Page;
 crmsfalink:Locator;

constructor(Page:Page){
this.Page=Page;
this.crmsfalink=this.Page.getByRole("link",{name:"CRM/SFA"});
}
async clickcrmsfalink(){
    this.crmsfalink.click();
}
}