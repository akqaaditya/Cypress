/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'


const homePage = new HomePage()
// runs once before all tests in the block


beforeEach(() => {
  cy.fixture('createAccount.json').then(function (data) {
    this.data = data
  })
})

Given('I navigate to the homepage', () => {
  UrlUtils.getIWChomePageUrl()
})
And('I login to site with valid credentials', function() {
  genericUtil.login(this.data.loginEmail, this.data.loginPwd)
})

When('I click on profile icon from header', () => {
  homePage.getProfileIcon().click()
})
And('I enter {string} in email textbox', (email) => {
  homePage.getEmailTextBox().type(email,{force : true})
})

And('I enter {string} in password textbox', (password) => {
  homePage.getPasswordTextBox().type(password);
})

When('I click on submit button', () => {
  homePage.getSubmitButton().click().wait(100)
})

Then('I logged in successfully', () => {
  homePage.getmyAccountHeading()
})

