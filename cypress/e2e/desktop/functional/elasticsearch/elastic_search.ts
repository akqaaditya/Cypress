/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import elasticSearch from '../../../../pageObject/functional/elasticSearch'
import UrlUtils from '../../../../utils/pageUrlUtil'

let commondata
const elasticsearch = new elasticSearch()


beforeEach(() => {
  cy.fixture('common.json').then(function (data) {
    
    commondata = data
  })
});

Given('I navigate to the homepage', () => {
    UrlUtils.getIWChomePageUrl()
  });
  
  And('User click on the search icon', () => {
    elasticsearch.getSearchIocn().click()
  });
  
  And('user click on the predefined filter', () => {
    elasticsearch.clickPrefilter().click()
  });
  
  When('user click on the explore by collection filter', () => {

    elasticsearch.getExploreCollection().click()
    
  });
  
  And('User enters text in the search field', () => {
    elasticsearch.getsearchInput().click().type(commondata.searchinput)
  });
  
  When('User clicks on the search Button', () => {
    elasticsearch.getsearchCta().click()
  });
  
  Then('user Verify result are displayed', () => {
   cy.isVisible(elasticsearch.getResult()).should('be.visible')
  });
  
  Then('user Verify predfine filter is applyied', () => {
    cy.isVisible(elasticsearch.getFilterApplied()).should('be.visible')
  });
  
  Then('user Verify filter predfine collection filter is applyied', () => {
    cy.get(elasticsearch.getFilterApplied()).should('be.visible')
  });