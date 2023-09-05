/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import FlightStatusPage from '../../../../pageObject/functional/flightsSearch'
import UrlUtils from '../../../../utils/pageUrlUtil'
import FlightSerach from '../../../../utils/flightsSearchUtil'


before(function () {
  cy.fixture('agoda.json').then(function (data) {
    this.data = data
  })
})

 /*   
    .get("[data-component='collapsibleBox-link-open']").click()
}) */

Given('I am on the flight status page', function() {
  cy.visit(this.data.url)
});

When('I click the close button on advertisement', () => {
  FlightStatusPage.closeAdvertisement();
});

And('I enter the departure airport as "CGN"', function(){
  FlightStatusPage.OriginAirport().type(this.data.originAirport)
  FlightStatusPage.selectOriginAirport().should("have.text",this.data.originAirportName)
});

And('I select "Cologne Bonn Airport" from the results', () => {
  FlightStatusPage.selectOriginAirport().click()
});

And('I enter the destination as "BER"', function(){
  FlightStatusPage.DestinationAirport().type(this.data.destinationAirport)
  FlightStatusPage.selectDestinationAirport().should("have.text",this.data.destinationAirport)
});

And('I select "BER" from the results', () => {
  FlightStatusPage.selectDestinationAirport().click()
});

And('I select the travel date', function(){
  cy.isVisible(FlightStatusPage.seeCalendar())
  FlightStatusPage.selectDate(this.data.travelDate)
});

And('I click the Search Flights button', () => {
  FlightStatusPage.searchFlightsButton()
});

Then('I should see the flight search results', () => {
  cy.isVisible(FlightStatusPage.flightHeadingVisibility())
});

And('the results should include flights for searched airports', function(){
  cy.shouldIncludeText(FlightStatusPage.flightHeadingVisibility(),this.data.selectedflightText)
});

And('the selected date should be highlighted', function() {
  cy.isVisible(FlightStatusPage.currentDateHighlighted())
    .shouldIncludeText(FlightStatusPage.currentDateHighlighted(),this.data.selectedDate)
})

When('I click on see more',()=>{
  FlightStatusPage.clickShowMore()
  // .get('[data-component="flight-filter-item-airline"] [value="Eurowings"]+span').click()
}) 

// And('I select {string} from flight filter',(flight: String)=>{
//   FlightStatusPage.selectFlightFilter().each(($e1, index, $list)=>{
//     const flightText = $e1.text()
//     cy.log(flightText)
//     if(flightText===flight)
//     {
//       cy.log('Found matching flight:', flightText)
//         $e1.click()
//     }
// })
// 
And('I select {string} from flight filter',function(){
  FlightStatusPage.selectFlightFilter()
  cy.isVisible(FlightStatusPage.flightHeadingVisibility())
  cy.shouldIncludeText(FlightStatusPage.flightHeadingVisibility(),this.data.selectedflightText)
})

And('I verify the filter result should diplay {string} airline',()=>{
  FlightSerach.filterResult()
})

When('I search flight',()=>{
  FlightSerach.searchFlight()
})
