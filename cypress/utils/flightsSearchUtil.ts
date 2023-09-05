import FlightStatusPage from "../pageObject/functional/flightsSearch"

class FlightSerach{
        static searchFlight(){
        // fetching data from fixture
        cy.fixture('agoda.json').then((fixtureData) => {
        // searching flight function
        FlightStatusPage.closeAdvertisement()
        // entering origin
        FlightStatusPage.OriginAirport().type(fixtureData.originAirport)
        FlightStatusPage.selectOriginAirport().should("have.text",fixtureData.originAirportName)
        //selecting origin from the list
        FlightStatusPage.selectOriginAirport().click()
        //entering destination in field
        FlightStatusPage.DestinationAirport().type(fixtureData.destinationAirport)
        FlightStatusPage.selectDestinationAirport().should("have.text",fixtureData.destinationAirport)
        //selecting destination from list
        FlightStatusPage.selectDestinationAirport().click()
        cy.isVisible(FlightStatusPage.seeCalendar())
        //selecting date from calander
        FlightStatusPage.selectDate(fixtureData.travelDate)
        FlightStatusPage.searchFlightsButton()
        cy.isVisible(FlightStatusPage.flightHeadingVisibility())
        cy.shouldIncludeText(FlightStatusPage.flightHeadingVisibility(),fixtureData.selectedflightText)
        cy.isVisible(FlightStatusPage.currentDateHighlighted())
        .shouldIncludeText(FlightStatusPage.currentDateHighlighted(),fixtureData.selectedDate)
    })
    }
    static selectFilters(){
        cy.fixture('agoda.json').then((fixtureData) => {
        FlightStatusPage.selectFlightFilter()
        cy.isVisible(FlightStatusPage.flightHeadingVisibility())
        cy.shouldIncludeText(FlightStatusPage.flightHeadingVisibility(),fixtureData.selectedflightText)

    })
    }
    static filterResult(){
        cy.fixture('agoda.json').then((fixtureData) => {
            cy.get('.FlightSlice__header--1U4S8:not([class*="FlightSlice__desktopHeaderMultiple--2VQ6_"])').each(($el, index, $list) => {
                cy.log(index.toString())
                cy.log($el)
                cy.wrap($el).find('.FlightSlice__airline--2QesG').shouldHaveText('.FlightSlice__header--1U4S8:not([class*="FlightSlice__desktopHeaderMultiple--2VQ6_"]) .FlightSlice__airline--2QesG',fixtureData.filterValue)
              })
        })
    }

}

    export default FlightSerach