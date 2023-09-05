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

