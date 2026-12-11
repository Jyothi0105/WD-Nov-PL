import {Page,Locator} from "@playwright/test";

export class MyLeadsPage{

 Page:Page;
    CreateLeadlink: Locator;
   
 constructor(Page:Page){
    this.Page=Page;
    this.CreateLeadlink=this.Page.getByRole("link",{name:"Create Lead"});

}
async clickcreateleads(){
await this.CreateLeadlink.click();
}
}