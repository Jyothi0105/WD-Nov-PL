import test from "@playwright/test";

import { Loginpage } from "../pages/loginpage";
import { Welcomepage } from "../pages/Welcomepage";
import { MyHomePage } from "../pages/MyHomePage";
//import { MyLeadsPage} from "../pages/MyLeadsPage";
//import { CreateLeadPage} from "../pages/CreateLeadsPage";
import {MyAccountspage} from "../pages/CreateAccountPage";
import { createAccount } from "../pages/CreateAccount";


test("Test to Login page methods",async({page})=>{

//Load the URL:
await page.goto("https://leaftaps.com/opentaps/control/main")    

//create the object for loginpage
let loginObj=new Loginpage(page);

//create the object for welcomepage
let WelcomePageObj=new Welcomepage(page);

//create the object for MyHomePage
let MyHomePageObj=new MyHomePage(page);

//create the object for MyLeadsPage
//let MyLeadsPageObj=new MyLeadsPage(page);

//create the object for Leads 
//let createLeadpageObj=new CreateLeadPage(page);

//create the object for MyAccountspage
let MyAccountspageObj=new MyAccountspage(page);

//Create the object for createAccount
let createAccountObj=new createAccount(page);



await loginObj.login();
await WelcomePageObj.clickcrmsfalink();
await MyHomePageObj.clickLeads();
//await MyLeadsPageObj.clickcreateleads();
//await createLeadpageObj.CreateLead();
await MyAccountspageObj.clickCreateAccount();
await createAccountObj.createAccount();
})