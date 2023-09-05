<<<<<<< HEAD
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import aral from '../../../../pageObject/functional/aral_iFrame'
import UrlUtils from '../../../../utils/pageUrlUtil'


before(function () {
  cy.fixture('createAccount.json').then(function (data) {
    this.data = data
  })
})

Given('I navigate to the aral online service page', () => {
  UrlUtils.getaraliFrmaePage()
})

And('I see service form', () => {
  cy.iFrameisVisible(aral.getsurveyFormiFrame())
})

And('I enter name in survey form', function(){
  cy.getIframe(aral.getsurveyFormiFrame(), aral.getnameField()).type(this.data.firstName)
})

And('I enter email ID', function(){
  cy.getIframe(aral.getsurveyFormiFrame(), aral.getEmailField()).type(this.data.email)
})

When(' I click Submit button', () => {
  cy.getIframe(aral.getsurveyFormiFrame(), aral.getsubmitButton()).click()
})

Then('I succesfully able to submit the form', () => {
  cy.checkRedirection('bp.com')
})

And('I see podbean', () =>{
  cy.iFrameisVisible(aral.getpodBeaniFrame()) 
})

And ('I see podbean title', function(){
  cy.iframeElementhasText(aral.getpodBeaniFrame(),aral.getpodBeanTitle(),this.data.expectedText)
  cy.iFrameattributeIsPresent(aral.getpodBeaniFrame(),aral.gettestTag(),this.data.tagName,this.data.imageUrl)
})



=======
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import aral from '../../../../pageObject/functional/aral_iFrame'
import UrlUtils from '../../../../utils/pageUrlUtil'

let formData
before(function () {
  cy.fixture('createAccount.json').then(function (data) {
    formData = data
  })
})

Given('I navigate to the aral online service page', () => {
  UrlUtils.getaraliFrmaePage()
})

And('I see service form', () => {
  cy.iFrameisVisible(aral.getsurveyFormiFrame())
})

And('I enter name in survey form', () => {
  cy.getIframe(aral.getsurveyFormiFrame(), aral.getnameField()).type(formData.firstName)
})

And('I enter email ID', () => {
  cy.getIframe(aral.getsurveyFormiFrame(), aral.getEmailField()).type(formData.email)
})

When(' I click Submit button', () => {
  cy.getIframe(aral.getsurveyFormiFrame(), aral.getsubmitButton()).click()
})

Then('I succesfully able to submit the form', () => {
  cy.checkRedirection('bp.com')
})

And('I see podbean', () =>{
  cy.iFrameisVisible(aral.getpodBeaniFrame()) 
})

And ('I see podbean title', ()=>{
  cy.iframeElementhasText(aral.getpodBeaniFrame(),aral.getpodBeanTitle(),formData.expectedText)
  cy.iFrameattributeIsPresent(aral.getpodBeaniFrame(),aral.gettestTag(),formData.tagName,formData.imageUrl)
})



>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
