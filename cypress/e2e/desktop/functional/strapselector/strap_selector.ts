
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import CheckOut from '../../../../pageObject/functional/checkOut'
import strapSelector from '../../../../pageObject/functional/strapSelector'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'
import GuestCheckout from '../../../../pageObject/functional/guestCheckOut'
import che


const strapselector = new strapSelector()
const checkout = new CheckOut()
const guestcheckout = new GuestCheckout()


let checkOutData
beforeEach(() => {
  
   cy.fixture('checkout.json').then(function(checkoutdata){
    checkOutData =checkoutdata
   })
});

Given('User is on strap selector page', () => {
  
  UrlUtils.getStrapFinder()
});

And('User enter search keyword', () => {
  strapselector.enterKeyword().type(checkOutData.straprefference);
});

When('user click on the search arrow', () => {
  strapselector.submitSearch().click()
  cy.wait(10000)
});

Then('user see result are successfully loaded', function() {
  strapselector.verifyresult().should('be.visible');
});

When('user click on collection', () => {
  strapselector.clickcollection().click()
});

And('user click on the any thumbnail', () => {
  strapselector.selectRefference().first().click();
});

And('user landed on buckle selection page and click on in buckle', () => {
  strapselector.selectbuckletype().click();
});

And('user landed on strap result page and select any strap', () => {
  strapselector.selectStrap().click()
});

And('user click on add page for strap', () => {
  strapselector.addtobag().click();
});

And('User click on the Go to bag navigation banner', () => {
  checkout.getGotoBag().click()
});

And('User click on checkout', () => {
  checkout.getCheckoutCta().click();
});

Then('user enter email', () => {

  guestcheckout.enterGuestEmail().click().type(checkOutData.guestemail);
});

And('user click on continue', () => {
  cy.wait(1000);
  guestcheckout.continueGuest().click();
});

Then('user select boutique tab', () => {
  guestcheckout.selectBoutiqueTab().click()
});

And('user select boutique and cofirm', () => {
  guestcheckout.SelectBoutiqueMap().click();
  guestcheckout.confirmBoutique().click();
});

And('user enter details billing address', () => {
 // guestcheckout.selectSalutation().select(1).invoke("val").should("eq","0001");
 //cy.get('select').select("US");
 guestcheckout.selectSalutation().eq(6).select(checkOutData.salutation)
// cy.get('select').eq(6).select("0001");
 // guestcheckout.selectSalutation().select("0001");
  guestcheckout.enterBillFirstName().click().type(checkOutData.firstname);
  guestcheckout.enterBillLastName().click().type(checkOutData.lastname);
  guestcheckout.enterBillStreet().click().type(checkOutData.streetnum);
  guestcheckout.enterBillStreetName().click().type(checkOutData.streetname);
  guestcheckout.enterBillCity().click().type(checkOutData.city)
  guestcheckout.enterBillZip().click().type(checkOutData.zipcode)
  guestcheckout.selectState().eq(7).select(checkOutData.state)
  guestcheckout.enterBillPhone().click().type(checkOutData.phone)

});

Then('user click on proceed payment', () => {
  guestcheckout.clickProccedPayment().click();

});

And('user click on cofirm address', () => {
  guestcheckout.confirmAddress().click();
  cy.wait(20000)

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

