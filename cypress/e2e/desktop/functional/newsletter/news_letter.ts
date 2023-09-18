/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import { contains } from 'cypress/types/jquery'
import HomePage from '../../../../pageObject/functional/homePage'
import NewsLetterRegister from '../../../../pageObject/functional/NewsLetter'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'


const newsLetter = new NewsLetterRegister()
const homePage = new HomePage()
// runs once before all tests in the block


beforeEach(() => {
  cy.fixture('createAccount.json').then(function (data) {
    this.data = data
  })
});

Given('User is already logged in', function() {
    UrlUtils.getIWChomePageUrl()
    genericUtil.login(this.data.loginEmail,this.data.loginPwd)
  });
  
  Given('I navigate to the homepage', () => {
    
    UrlUtils.getIWChomePageUrl()

  });
  
  When('I click newsletter arrow from footer', () => {
    newsLetter.getNewsLetterArrow().click()
  });
  
  And ('I enter email',function(){
   newsLetter.enterEmail().type(this.data.email);

  });
  
  And ('I enter deatils in the form',function(){
    
    newsLetter.getFirstName().click().type(this.data.firstName)
    newsLetter.getLastName().click().type(this.data.lastName)
   
  });
  
  And('I click on privacy checkbox', () => {
    newsLetter.getPrivacyCheckBox().click();
  });
  
  When('I click on subscribe button', () => {
    newsLetter.getSubscribeCta().click().wait(2000)
  });
  
  Then('newsletter subscribe successfully message displyed', () => {
    newsLetter.getConfirmText().should('have.text', "Your message has been sent successfully.")
   
  });

