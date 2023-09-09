
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import CheckOut from '../../../../pageObject/functional/checkOut'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'
import { realClick } from 'cypress-real-events/commands/realClick'


const checkout = new CheckOut()
const homePage = new HomePage()

beforeEach(() => {
    cy.fixture('createAccount.json').then(function (data) {
      this.data = data
    })
  });


Given('User is already logged in', function() {
    UrlUtils.getIWChomePageUrl()
    genericUtil.login(this.data.loginEmail,this.data.loginPwd)
    
  });
  
  Given('User Redirect to PDP URL', function() {
    cy.wait(2000)

      cy.visit(this.data.pdpUrl)
    
  });
  
  When('User click on the Add To Bag', () => {
    checkout.getAddToBag().focus().click().wait(500)
  });
  
  When('User click on the Go to bag navigation banner', () => {
    checkout.getGotoBag().click()
  });
  
  When('User click on checkout', () => {
    checkout.getCheckoutCta().click()

  });
  
  When('User click on choose delivery option', () => {
    checkout.getDeliveryOption().click()
  });
  
  When('User Enter Credit Card details', function()  {
    cy.wait(20000);
  checkout.getCcNumber().click().type('36006666333344',{force :true});
  checkout.getExpireyDate().click().type(this.data.expiryDate,{force:true});
  //checkout.getCvcCode().type(this.data.cvvNumber);
  //checkout.getCardName().type(this.data.nameOnCard)
    
  });
  
  When('User click on Pay Button', () => {
    checkout.getSubmitPaymentCC().click()
  });
  
  Then('User Verify order successfully placed', () => {
    // Add code to verify that the order has been successfully placed
    // You can use Cypress commands and assertions here
  });
  
  
  
  
  