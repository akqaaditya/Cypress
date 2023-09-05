<<<<<<< HEAD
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
=======
import HomePage from "../pageObject/functional/homePage"
let homePage=new HomePage()

class genericUtil{
    static login(email:string,password:string){
            homePage.getProfileIcon().click()
            homePage.getEmailTextBox().type(email)
            homePage.getPasswordTextBox().type(password)
            homePage.getSubmitButton().click()
          }
    }
    export default genericUtil  
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
