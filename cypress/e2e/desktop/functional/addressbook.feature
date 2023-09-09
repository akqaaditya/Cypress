Feature: AddressBook Scenarios

@Sanity @Regression 

Scenario Outline: Verify user is able to add a new address
Given User is already logged in
When user click on my profile icon and select addressbook
When the user clicks on the Add Address button
And the user selects the salutation from the drop-down as "<Salutation>"
And user enter "<first-name>" as the first name
And user enter "<last-name>" as the last name
And user enter "<street-number>" as the street number
And user enter "<street-name>" as the street name
And user enter "<city>" as the city
And user select "<state-name>" as the state
And user enter "<zip-code>" as the zip code
And user enter "<mobile>" as the phone number
And the user clicks on the Save Address button
Then a success message should be displayed
Examples:

|Salutation|first-name|last-name|street-number|street-name|city|state-name|zip-code|mobile|
|Mr.|Test|User|201|Harrison st.|San Fransisco|California|94105|9886467656|