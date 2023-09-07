/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import { realClick } from 'cypress-real-events/commands/realClick'
import HomePage from '../../../../pageObject/functional/homePage'
import UrlUtils from '../../../../utils/pageUrlUtil'


const homePage = new HomePage()

function generateRandomEmail() {
    const randomString = Math.random().toString(36).substring(7);
    return `aditya.pare+${randomString}@akqa.com`;
  }


// runs once before all tests in the block
before(function () {
    cy.fixture('createAccount.json').then(function (data) {
        this.data = data
    })
})

Given('I navigate to the homepage', () => {
    UrlUtils.getIWChomePageUrl()
})

And('I click on profile icon from header', () => {
    homePage.getProfileIcon().click()
})

When('I click on the register button', () => {
    homePage.getCreatAccountTab().click().wait(5000)
})

And('I enter first name and last name', function(){
   
   homePage.getcreateAccountFN().click().type(this.data.firstName,{delay:100})
   // homePage.getcreateAccountFN().should('be.visible').type(this.data.firstName)
    homePage.getcreateAccountLN().click().type(this.data.lastName,{force:true})
})

And('I entered Password in confirm filed', function(){

    
    homePage.getConfirmPassword().click().type(this.data.confrimPwd, { delay: 10})
})

And('I enter email in email textbox', function(){

    const randomEmail = generateRandomEmail();

    homePage.getcreateAccountEmail().type(randomEmail,{ force: true })
})

And('I enter password in password textbox', function(){
    homePage.getcreateAccountPassword().type(this.data.password, { delay: 10 })
})

And('I click on submit button', () => {
    homePage.getcreateAccountSubmitButton().click().wait(1000)
})

Then('I am successfully able to create account', () => {
    homePage.getRegistration().should('be.visible')

})