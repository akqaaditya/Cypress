
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import CheckOut from '../../../../pageObject/functional/checkOut'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'

const checkout = new CheckOut()
const homePage = new HomePage()

let checkOutData
beforeEach(() => {
    cy.fixture('createAccount.json').then(function (data) {
      this.data = data
    })

     cy.fixture('checkout.json').then(function(checkoutdata){
      checkOutData =checkoutdata
     })
  });

Given('User is already logged in', function() {
    UrlUtils.getIWChomePageUrl()
    genericUtil.login(this.data.loginEmail,this.data.loginPwd)
    
  });
  
  Given('User Redirect to PDP URL', function() {
    cy.wait(3000)
    UrlUtils.getIWCPdpUrl()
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
    cy.wait(25000);

    cy.get('iframe').eq(0).then(($iframe) => {
    const iframe = $iframe.contents();
    cy.wrap(iframe.find(checkout.getCcNumber())).type(checkOutData.ccNumber);
   
    });
      
    checkout.getExpireyDate().then(($iframe) => {

     const iframe = $iframe.contents();
     cy.wrap(iframe.find(checkout.getExpiryinput())).type(checkOutData.expiryDate)

    });
   
    checkout.getCvcCode().then(($iframe) => {
      const iframe = $iframe.contents();
     cy.wrap(iframe.find(checkout.getCvvinput())).type(checkOutData.cvvNumber)

      
    });
        
  });

  When('User click on Pay Button', () => {
    checkout.getSubmitPaymentCC().click()
  });
  
  Then('User Verify order successfully placed', function()  {
    cy.shouldContainsText(checkout.getorderconfirmation(),checkOutData.confirmtext)

  });

  And ('User select paypal radio button', () =>{
   
  checkout.selectPayapRadioButton().click();

  });

  When('User clicks on the "Pay with PayPal button', () => {

    checkout.selectPaypalContinueCta().then(($iframe) => {

      const iframe = $iframe.contents();
      cy.wrap(iframe.find(checkout.paypalConinue())).click()
      checkout.selectPaypalContinueCta()
 
     });
    
  });
  
  When('User enters PayPal credentials', () => {
    
 checkout.enterPaypalUserName().type(checkOutData.paypaluser);
 checkout.enterPaypalPassword().type(checkOutData.paypalpassword)
   
  });
  
  When('User clicks "Continue"', () => {

    checkout.paypalLogin().click();
    checkout.paypalSubmit().click()
  
  });
  
  
