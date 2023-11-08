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
    elasticsearch.getSearchIcon().click()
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
   cy.isVisible(elasticsearch.getResult())
  });
  
  Then('user Verify predefined filter is applied', () => {
    cy.isVisible(elasticsearch.getFilterApplied())
  });
  
  Then('user Verify filter predefined collection filter is applied', () => {
    cy.get(elasticsearch.getFilterApplied())
  });