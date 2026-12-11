import {test as base} from "@playwright/test";

import { Loginpage } from "../pages/loginpage";
import { Welcomepage } from "../pages/Welcomepage";
import { MyHomePage } from "../pages/MyHomePage";


type MyFixtures={
myHomePage:MyHomePage;
}

export const test=base.extend<MyFixtures>({
myHomePage:async({page},use)=>{

//load the url    
await page.goto("https://leaftaps.com/opentaps/control/main")

//Create the object for LoginPage
let loginObj=new Loginpage(page);
await loginObj.login();

//Create the object for WelcomePage
let welcomeObj=new Welcomepage(page);
await welcomeObj.clickCrmsfaLink();

//Create the object for MyHomePage
let myHomePageObj=new MyHomePage(page);


await use(myHomePageObj);
}
})