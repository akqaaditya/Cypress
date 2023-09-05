<<<<<<< HEAD

const
    searchBox = '.gLFyf',
cookiesBanner = 'nr-cookie-notification',
cookiesAllowButton = '.nr-cookie-notification__cta>button',
manageCookiesPref = '.nr-cookie-notification__cta>a',
cookiesBannerHeading = '.nr-cookie-notification__title'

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
=======

const
    searchBox = '.gLFyf',
cookiesBanner = 'nr-cookie-notification',
cookiesAllowButton = '.nr-cookie-notification__cta>button',
manageCookiesPref = '.nr-cookie-notification__cta>a',
cookiesBannerHeading = '.nr-cookie-notification__title'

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
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
export default Castrol