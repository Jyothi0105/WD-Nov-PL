import {Page,Locator} from "@playwright/test";

export class MyHomePage{

Page:Page;
LeadsLink:Locator;

constructor(Page:Page){
    this.Page=Page;
    this.LeadsLink=this.Page.getByRole("link",{name:"Leads"});
}
async clickLeads(){
    this.LeadsLink.click();
}
}

