<<<<<<< HEAD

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
}
=======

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
}
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
export default UrlUtils