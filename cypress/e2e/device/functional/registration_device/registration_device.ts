<<<<<<< HEAD
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import UrlUtils from '../../../../utils/pageUrlUtil'

let accountData
const homePage = new HomePage()
// runs once before all tests in the block
before(function () {
    cy.fixture('createAccount.json').then(function (data) {
        accountData = data
    })
})

Given('I navigate to the homepage', () => {
    UrlUtils.gethomePageUrl()
})

And('I click on profile icon from header', () => {
    homePage.getProfileIcon().click()
})

When('I click on create account tab', () => {
    homePage.getCreatAccountTab().click()
})

And('I enter first name and last name', () => {
    homePage.getcreateAccountFN().type(accountData.firstName)
    homePage.getcreateAccountLN().type(accountData.lastName)
})

And('I select location from location dropdown', () => {
    homePage.getlocationDropdown().select(accountData.location)
})

And('I enter email in email textbox', () => {
    homePage.getcreateAccountEmail().type(accountData.email, { force: true })
})

And('I enter password in password textbox', () => {
    homePage.getcreateAccountPassword().type(accountData.password, { force: true })
})

And('I click on submit button', () => {
    homePage.getcreateAccountSubmitButton().click({ force: true })
})

Then('I am successfully able to create account', () => {

=======
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import UrlUtils from '../../../../utils/pageUrlUtil'

let accountData
const homePage = new HomePage()
// runs once before all tests in the block
before(function () {
    cy.fixture('createAccount.json').then(function (data) {
        accountData = data
    })
})

Given('I navigate to the homepage', () => {
    UrlUtils.gethomePageUrl()
})

And('I click on profile icon from header', () => {
    homePage.getProfileIcon().click()
})

When('I click on create account tab', () => {
    homePage.getCreatAccountTab().click()
})

And('I enter first name and last name', () => {
    homePage.getcreateAccountFN().type(accountData.firstName)
    homePage.getcreateAccountLN().type(accountData.lastName)
})

And('I select location from location dropdown', () => {
    homePage.getlocationDropdown().select(accountData.location)
})

And('I enter email in email textbox', () => {
    homePage.getcreateAccountEmail().type(accountData.email, { force: true })
})

And('I enter password in password textbox', () => {
    homePage.getcreateAccountPassword().type(accountData.password, { force: true })
})

And('I click on submit button', () => {
    homePage.getcreateAccountSubmitButton().click({ force: true })
})

Then('I am successfully able to create account', () => {

>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
})