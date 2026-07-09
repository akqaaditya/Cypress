/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import countrySelector from '../../../../pageObject/functional/countrySelector'
import aral from '../../../../pageObject/functional/contactUs'
import UrlUtils from '../../../../utils/pageUrlUtil'
import { realClick } from 'cypress-real-events/commands/realClick'

let commondata

beforeEach(() => {
  cy.fixture('common.json').then(function (data) {
    
    commondata = data
  })
});
const countryselector = new countrySelector()


Given('User is on the home page', () => {
    UrlUtils.getIWChomePageUrl()
  });
  
  When('User clicks on the country selector', () => {
    countryselector.getCountryDropDown().click()
  });
  
  When('User selects the country from drop list', () => {

   countryselector.getIntCountry().click({force: true})

  });
  

  Then('User verifies the URL', () => {

    cy.verifyUrl('/en/home.html')
   
  });
  
  Then('User verifies currency in the header', () => {

    countryselector.getIcon().verifyTextContains(commondata.currencyint)
    
   //countryselector.getIcon().invoke('text').should('include',commondata.currencyint)
  });
  
  
  
  When('User select switzerland the country from drop list', () => {

    countryselector.getSwissCountry().click({force: true})
   
  });
  
  When('User select the language', () => {

    countryselector.selectSwissLangauge().click({force: true})
    
  });
  
  Then('User verifies swiss URL', () => {

     cy.verifyUrl('/ch/de/home.html')
  });
  
  Given('User is on the PDP page', () => {
  
    UrlUtils.getIWCPdpUrl()
  
  });
  
  Then('User is redirected to a new PDP and verifies currency', () => {

    countryselector.getPdpPrice().invoke('text').should('contains',commondata.pdpcurrency)
    
  });
  