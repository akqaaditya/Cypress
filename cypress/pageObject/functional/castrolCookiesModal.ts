
const
    searchBox = '.gLFyf'
const cookiesBanner = 'nr-cookie-notification'
const cookiesAllowButton = '.nr-cookie-notification__cta>button'
const manageCookiesPref = '.nr-cookie-notification__cta>a'
const cookiesBannerHeading = '.nr-cookie-notification__title'

class Castrol {
    static gettextbox = () => {
        return searchBox
    }
    static clicktextbox = () => {
        return cy.get(searchBox)
    }
    static getcookiesBanner = () => {
        return cookiesBanner
    }
    static getcookiesAllowButton = () => {
        return cy.get(cookiesAllowButton)
    }
    static getmanageCookiesPref = () => {
        return cy.get(manageCookiesPref)
    }
    static getcookiesBannerHeading = () => {
        return cookiesBannerHeading
    }
}
export default Castrol