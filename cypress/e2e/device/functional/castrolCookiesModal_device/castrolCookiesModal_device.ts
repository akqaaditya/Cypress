<<<<<<< HEAD
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import Castrol from '../../../../pageObject/functional/castrolCookiesModal'
import UrlUtils from '../../../../utils/pageUrlUtil'

Given('I navigate to castrol site', () => {
  UrlUtils.getcastrolHomepage()
})

When('I see cookie banner', () => {
  cy.isVisible(Castrol.getcookiesBanner())
})

And('I see cookies banner heading', () => {
  cy.isVisible(Castrol.getcookiesBannerHeading())
})

And('I accept cookie modal', () => {
  Castrol.getcookiesAllowButton().click()
})

Then('cookie modal disappears', () => {
  cy.isNotVisible(Castrol.getcookiesBanner()).isNotVisible(Castrol.getcookiesBannerHeading())
})

=======
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import Castrol from '../../../../pageObject/functional/castrolCookiesModal'
import UrlUtils from '../../../../utils/pageUrlUtil'

Given('I navigate to castrol site', () => {
  UrlUtils.getcastrolHomepage()
})

When('I see cookie banner', () => {
  cy.isVisible(Castrol.getcookiesBanner())
})

And('I see cookies banner heading', () => {
  cy.isVisible(Castrol.getcookiesBannerHeading())
})

And('I accept cookie modal', () => {
  Castrol.getcookiesAllowButton().click()
})

Then('cookie modal disappears', () => {
  cy.isNotVisible(Castrol.getcookiesBanner()).isNotVisible(Castrol.getcookiesBannerHeading())
})

>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
