Feature: AddressBook Scenarios

@Sanity @Regression @address_book

Scenario: Verify user is able to add a new address
Given User is already logged in
When User click on my profile icon and select addressbook
When The user clicks on the Add Address button
And User enter the details
And The user clicks on the Save Address button
Then A success message should be displayed

