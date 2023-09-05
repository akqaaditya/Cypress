/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import aral from '../../../../pageObject/functional/flightsSearch'
import UrlUtils from '../../../../utils/pageUrlUtil'
import FlightSerach from '../../../../utils/flightsSearchUtil'

let flightData
before(function () {
  cy.fixture('flightsearch.json').then(function (data) {
    flightData = data
  })
})

Given('I navigate to flight search page', () => {
  cy.visit(flightData.url)
})



