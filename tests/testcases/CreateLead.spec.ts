import {test} from "../testcases/fixtures";
import { Loginpage } from "../pages/loginpage";
import { Welcomepage } from "../pages/Welcomepage";
import { MyLeadsPage } from "../pages/MyLeadsPage";
import { CreateLeadPage} from "../pages/CreateLeadsPage";

test("Test to Have Login Page Methods", async({page,myHomePage})=>{

//Create the object for MyLeadsPae
let MyLeadsPageObj=new MyLeadsPage(page);

//Create the object for CreateLeadPage
let CreateLeadPageObj=new CreateLeadPage(page);

await myHomePage.clickLeads();
await MyLeadsPage.clickCreateLeads();
   await CreateLeadPageObj.createLead();


})