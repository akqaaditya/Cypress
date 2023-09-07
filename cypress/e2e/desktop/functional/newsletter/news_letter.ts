/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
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
    homePage.getProfileIcon().click()
    homePage.getEmailTextBox().type(this.data.loginEmail,{force : true})
    homePage.getPasswordTextBox().type(this.data.loginPwd)
    homePage.getSubmitButton().click().wait(100)
    
    
  });
  
  Given('I navigate to the homepage', () => {
    
    UrlUtils.getIWChomePageUrl()

  });
  
  When('I click newsletter arrow from footer', () => {
    newsLetter.getNewsLetterArrow().click().wait(2000)
  });
  

  And ('I enter email',() => {
   newsLetter.enterEmail().type('john.doe@example.com');


  });
  
  And ('I enter deatils in the form',function(){
    
    newsLetter.getFirstName().click().type('John')
    newsLetter.getLastName().click().type('Doe')
   

  });
  
  And('I click on privacy checkbox', () => {
    newsLetter.getPrivacyCheckBox().click();
  });
  
  When('I click on subscribe button', () => {
    newsLetter.getSubscribeCta().click().wait(1000)
  });
  
  Then('newsletter subscribe successfully message displyed', () => {
    // Implement assertion for the success message
    // Use Cypress commands to verify the success message is displayed
    newsLetter.getConfirmText().should('be.visible')
   // cy.contains('Newsletter subscribed successfully').should('be.visible');
  });

