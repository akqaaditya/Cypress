
class UrlUtils {
  static getUrlFromJson(environment: string, urlKey: string): Cypress.Chainable<string> {
    return cy.fixture('env.json').then((jsonData) => {
      return jsonData[environment].env[urlKey];
    })
  }
 
  static gethomePageUrl() {
    return this.getUrlFromJson(Cypress.env('environment'), 'homePage').then((url) =>{
      cy.visit(url)
    })
  }
  static getcastrolHomepage() {
    return this.getUrlFromJson(Cypress.env('environment'), 'castrolHomepage').then((url) =>{
      cy.visit(url)
    })
  }
  static getaraliFrmaePage(){
    return this.getUrlFromJson(Cypress.env('environment'), 'aralOnlineServices').then((url)=>{
      cy.visit(url)
    })
  }
  static getIWChomePageUrl() {
    return this.getUrlFromJson(Cypress.env('environment'), 'iwcHomePage').then((url) =>{
      cy.visit(url)
    })
  }
  static getIWCPdpUrl() {
    return this.getUrlFromJson(Cypress.env('environment'), 'iwcPdpPage').then((url) =>{
      cy.visit(url)
    })
  }
  static getStrapFinder(){
    return this.getUrlFromJson(Cypress.env('environment'), 'iwcStrapFinder').then((url) =>{
    cy.visit(url)

    })
  }
  static getIWCOutOfstockPdpUrl() {
    return this.getUrlFromJson(Cypress.env('environment'), 'iwcOutStockPDP').then((url) =>{
      cy.visit(url)
    })
  }
}
export default UrlUtils