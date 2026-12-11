import { Locator,Page } from "@playwright/test";

export class Loginpage{
    Page:Page
    UsernameField:Locator
    PasswordField:Locator
    LoginButton:Locator


constructor(Page:Page){
this.Page=Page;
this.UsernameField=this.Page.getByRole("textbox",{name:"username"});
this.PasswordField=this.Page.getByRole("textbox",{name:"Password"});
this.LoginButton=this.Page.getByRole("button",{name:"Login"});
}
async login(){

await this.UsernameField.fill("Demosalesmanager");
await this.PasswordField.fill("crmsfa");
await this.LoginButton.click();    
}
 
}
