<<<<<<< HEAD
import Castrol from "../pageObject/functional/castrolCookiesModal";


class cookiesBanneUtil {

    static acceptCookies(){
        if(cy.isVisible(Castrol.getcookiesBanner())){
            Castrol.getcookiesAllowButton().click()
        }
        else{
            cy.log('Cookies banner is not available')
        }
       
    }
}
export default cookiesBanneUtil

=======
import Google from "../pageObject/functional/castrolCookiesModal";


class cookiesBanneUtil {

    static acceptCookies(){
        if(cy.isVisible(Google.getcookiesBanner())){
            Google.getcookiesAllowButton().click()
        }
        else{
            cy.log('Cookies banner is not available')
        }
       
    }
}
export default cookiesBanneUtil

>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
