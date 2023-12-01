Feature: Verify Elastic Search Functionality
@Sanity @Regression search

Scenario: Verify user able search from the predefined filter
Given I navigate to the homepage
And User click on the search icon
When user click on the predefined filter
Then user Verify result are displayed
Then user Verify predefined filter is applied

Scenario: Verify user is able to search by collection filter 
Given I navigate to the homepage
And User click on the search icon
When user click on the explore by collection filter
Then user Verify result are displayed
Then user Verify filter predefined collection filter is applied


Scenario: Verify user able search by entering keyword
Given I navigate to the homepage
And User click on the search icon
And User enters text in the search field
When User clicks on the search Button
Then user Verify result are displayed
