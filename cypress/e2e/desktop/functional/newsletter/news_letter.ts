/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'

import HomePage from '../../../../pageObject/functional/homePage'
import NewsLetterRegister from '../../../../pageObject/functional/NewsLetter'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'


const newsLetter = new NewsLetterRegister()
const homePage = new HomePage()
// runs once before all tests in the block

let ndata

beforeEach(() => {
  cy.fixture('createAccount.json').then(function (data) {
    
    ndata = data
  })
});

Given('User is already logged in', function() {
    UrlUtils.getIWChomePageUrl()
    genericUtil.login(ndata.loginEmail,ndata.loginPwd)
  });
  
  Given('I navigate to the homepage', () => {
    
    UrlUtils.getIWChomePageUrl()

  });
  
  When('I click newsletter arrow from footer', () => {
    newsLetter.getNewsLetterArrow().click()
  });
  
  And ('I enter email',function(){
   newsLetter.enterEmail().type(ndata.email);

  });
  
  And ('I enter deatils in the form',function(){
    
    newsLetter.getFirstName().click().type(ndata.firstName)
    newsLetter.getLastName().click().type(ndata.lastName)
   
  });
  
  And('I click on privacy checkbox', () => {
    newsLetter.getPrivacyCheckBox().click();
  });
  
  When('I click on subscribe button', () => {
    newsLetter.getSubscribeCta().click()
  });
  
  Then('newsletter subscribe successfully message displyed', () => {
     
    cy.shouldHaveText(newsLetter.getConfirmText(),"Your message has been sent successfully.")
   
  });

