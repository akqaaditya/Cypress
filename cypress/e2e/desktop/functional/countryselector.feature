Feature: Verify Country Selector functionality
@Sanity @Regression 

Scenario: Verify user can select country from country selector 
Given User is on the home page
And User clicks on the country selector 
When User selects the country from drop list
Then User verifies the URL
Then User verifies currency in the header


Scenario: Verify user can select multilangauge country 
Given User is on the home page
And User clicks on the country selector
When User select switzerland the country from drop list
And User select the language
Then User verifies swiss URL


Scenario: Verify currency is changing on redirect to other country
Given User is on the PDP page
And User clicks on the country selector
When User select switzerland the country from drop list
And User select the language
Then User is redirected to a new PDP and verifies currency


