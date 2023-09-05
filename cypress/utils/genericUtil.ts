import HomePage from "../pageObject/functional/homePage"
let homePage=new HomePage()

class genericUtil{
    static login(email:string,password:string){
            homePage.getProfileIcon().click().wait(100)
            homePage.getEmailTextBox().type(email,{force:true})
            homePage.getPasswordTextBox().type(password)
            homePage.getSubmitButton().click().wait(100)
          }
    }
    export default genericUtil  
