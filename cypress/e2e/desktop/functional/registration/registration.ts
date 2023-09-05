/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import UrlUtils from '../../../../utils/pageUrlUtil'


const homePage = new HomePage()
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
    homePage.getCreatAccountTab().click()
})

And('I enter first name and last name', function(){
    homePage.getcreateAccountFN().type(this.data.firstName,{force:true})
    homePage.getcreateAccountLN().type(this.data.lastName,{force:true})
})

And('I entered Password in confirm filed', function(){
    homePage.getConfirmPassword().type(this.data.confrimPwd)
})

And('I enter email in email textbox', function(){
    homePage.getcreateAccountEmail().type(this.data.email, { force: true })
})

And('I enter password in password textbox', function(){
    homePage.getcreateAccountPassword().type(this.data.password, { force: true })
})

And('I click on submit button', () => {
    homePage.getcreateAccountSubmitButton().click({ force: true })
})

Then('I am successfully able to create account', () => {

})