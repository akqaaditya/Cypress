const 
closeButton = "button.ab-close-button",
originSearchInput = "#flight-origin-search-input",
selectOriginAirport = "//span[contains(text(),'Cologne Bonn Airport')]",
destinationSearchInput = "#flight-destination-search-input",
selectDestinationAirport = "//span[contains(text(),'BER')]",
calendar = '.DateSelector__Popup',
dateSelector = 'span[data-selenium-date="',
searchButton = "button[data-selenium='searchButton']",
flightSearchResults = ".Box-sc-kv6pi1-0.jEyiBE h1",
selectedDate = "div.CalendarSearchButton__selected--3A-kV",
collapsibleBoxOpenLink = "[data-component='collapsibleBox-link-open']",
filterValueCheckbox ='[data-component="flight-filter-item-airline"] [value="Eurowings"]+span'



class FlightStatusPage {

    static closeAdvertisement() {
        return cy.get(closeButton).click();
      }
    
    static OriginAirport() {
        return cy.get(originSearchInput)
    }

    static selectOriginAirport() {
        return cy.xpath(selectOriginAirport)
    }

    static DestinationAirport() {
       return cy.get(destinationSearchInput)
    }

    static selectDestinationAirport() {
        return cy.xpath(selectDestinationAirport)
    }

    static seeCalendar() {
        return calendar
    }

    static flightHeadingVisibility() {
        return flightSearchResults
    }

    static flightResultsVisibility() {
        return cy.get(flightSearchResults)
    }

    static selectDate (date : String) {
        return cy.get(dateSelector + date + '"]').click()
    }
    
    static searchFlightsButton = () => {
        return cy.get(searchButton).click()
    }

    static currentDateHighlighted() {
        return selectedDate
    }

    static clickShowMore() {
        return cy.get(collapsibleBoxOpenLink).click()
    }
    static selectFlightFilter() {
        return cy.get(filterValueCheckbox).click()

    }
}

export default FlightStatusPage