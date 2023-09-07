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

