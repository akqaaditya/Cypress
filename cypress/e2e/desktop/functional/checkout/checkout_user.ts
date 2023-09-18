
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import CheckOut from '../../../../pageObject/functional/checkOut'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'

const checkout = new CheckOut()
const homePage = new HomePage()

beforeEach(() => {
    cy.fixture('createAccount.json').then(function (data) {
      this.data = data
    })

     cy.fixture('checkout.json').then(function(checkoutdata){
     this.checkoutdata =checkoutdata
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
    cy.wait(30000);
    cy.get('iframe').eq(0).then(($iframe) => {
    const iframe = $iframe.contents();
    cy.wrap(iframe.find('input[aria-label="Card number"]')).type(this.checkoutdata.ccNumber);
    //cy.wrap(iframe.find('input[aria-label="Expiry date"]')).type(this.checkoutdata.expireDate);
    //cy.wrap(iframe.find('input[aria-label="Security code"]')).type(this.checkoutdata.cvvNumber);
    //cy.wrap(iframe.find('input[name="holderName"]')).type(this.checkoutdata.nameOnCard);
    // Now you can interact with elements inside the iframe using iframe.find() or other Cypress commands
    //const newa = iframe.('input[aria-label="Card number"]')
    //cy.get(newa).type(this.checkoutdata.ccNumber)
    // iframe.find('#input[aria-label="Card number"]').type('333333333333',{force :true});
    });
    cy.get('iframe').eq(1).then(($iframe) => {
      const iframe = $iframe.contents();
      cy.wrap(iframe.find('input[aria-label="Expiry date"]')).type(this.checkoutdata.expireDate);
      //cy.wrap(iframe.find('input[aria-label="Security code"]')).type(this.checkoutdata.cvvNumber);
      //cy.wrap(iframe.find('input[name="holderName"]')).type(this.checkoutdata.nameOnCard);
      // Now you can interact with elements inside the iframe using iframe.find() or other Cypress commands
      //const newa = iframe.('input[aria-label="Card number"]')
      //cy.get(newa).type(this.checkoutdata.ccNumber)
      // iframe.find('#input[aria-label="Card number"]').type('333333333333',{force :true});
      });

  //checkout.getCcNumber().click().type(this.checkoutdata.ccNumber,{force :true});
  //checkout.getExpireyDate().click().type(this.checkoutdata.expiryDate,{force:true});
  //checkout.getCvcCode().type(this.checkoutdata.cvvNumber);
  //checkout.getCardName().type(this.checkoutdata.nameOnCard)  
  });

  When('User click on Pay Button', () => {
    checkout.getSubmitPaymentCC().click()
  });
  
  Then('User Verify order successfully placed', () => {
    // Add code to verify that the order has been successfully placed
    // You can use Cypress commands and assertions here
  });
  
