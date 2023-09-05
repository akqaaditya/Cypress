/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import ContactsUsSubmit from '../../../../pageObject/functional/contactUs'
import aral from '../../../../pageObject/functional/contactUs'
import UrlUtils from '../../../../utils/pageUrlUtil'



const contactUs = new ContactsUsSubmit()

before(function () {
  cy.fixture('contactus.json').then(function (data) {
    this.data = data
  })
})

Given(`user is on the contactus page`, function() {
  cy.visit(this.data.url)
})
 
When('user enter first name',function(){
  contactUs.getFnameTextBox().type(this.data.firstname)
  
})
And('user enter last name',function(){
  contactUs.getLnameTextBox().type(this.data.lastname)
  
})
And('user enter email in email textbox',function(){
  contactUs.getEamilTextBox().type(this.data.email)
  
})
And('user enter mobile number in textbox',function(){
  contactUs.getMobileTextBox().type(this.data.mobile)
  
})
And('user enter message in textbox',function(){
  contactUs.getMessageText().type(this.data.message)
  
})

And('user click on the privacy policy checkbox',function(){
contactUs.getPrvacyPolicyCheckbox()
  
})

And('user click on send my message button',function(){
contactUs.getSubmitButton().click

})

Then('user successfully sent message',function(){
contactUs.submitSuccess()

})
