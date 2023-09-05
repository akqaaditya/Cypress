
Feature: Registration Scenarios

@Sanity @Regression @registration

Scenario: Creating a new account
Given I navigate to the homepage
And I click on profile icon from header
When I click on the register button
And I enter first name and last name
And I enter email in email textbox
And I enter password in password textbox
And I entered Password in confirm filed
And I click on submit button
Then I am successfully able to create account