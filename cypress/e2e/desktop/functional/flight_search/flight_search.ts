/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import aral from '../../../../pageObject/functional/flightsSearch'
import UrlUtils from '../../../../utils/pageUrlUtil'

before(function () {
  cy.fixture('flightsearch.json').then(function (data) {
    this.data = data
  })
})

Given('I navigate to flight search page', function() {
  cy.visit(this.data.url)
})
