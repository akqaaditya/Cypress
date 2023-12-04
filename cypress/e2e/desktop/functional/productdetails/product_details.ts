/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import ProductDeatils from '../../../../pageObject/functional/productDetails'
import UrlUtils from '../../../../utils/pageUrlUtil'

let commondata

const productDeatils = new ProductDeatils

beforeEach(() => {
    cy.fixture('common.json').then(function (data) {
      
      commondata = data
    })
  });

Given("User is on the PDP page", () => {

  UrlUtils.getIWCPdpUrl()
  
});

Given("User is on the out of stoclPDP page", ()=>{
  UrlUtils.getIWCOutOfstockPdpUrl()  

});

Then("the user verifies the call to buy CTA Present", () => {
  cy.xpath(productDeatils.findcalltoBuy()).should('be.visible');
  
});

Then("user verifies size guide present", () => {
  cy.isVisible(productDeatils.findGuide())
 
});

Then("user verifies the reference number of the watch", () => {
  cy.xpath(productDeatils.getReferenceNumber()).should('be.visible')

});

Then("user verifies call to enquire CTA present", () => {

 cy.xpath(productDeatils.findCallToEnquiry()).should('be.visible')
  
});

Then("user verifies the boutique appointment link", () => {
 
  cy.isVisible(productDeatils.findBtqAppointment())


});

Then("user verifies sustainability section present", () => {

  cy.get(productDeatils.findSustaibility()).scrollIntoView();

  cy.isVisible(productDeatils.findSustaibility())
  
  
});

Then("user verifies the watch details section present", () => {

  cy.isVisible(productDeatils.findWatchDeatils())

});

Then("user verifies the case tab of the watch details section", () => {

  cy.isVisible(productDeatils.findCaseDetail())
  
});

Then("user verifies heading present of care your watch", () => {

cy.isVisible(productDeatils.findcareWatch())
  
});

When("user click on the movement tab", () => {

  productDeatils.selectMovement().click()
  
});

Then("user verifies the details of movement is present", () => {

cy.isVisible(productDeatils.findMovment())
  
});


