
Feature: Verify News letter
@Sanity @Regression @login

Scenario Outline: Verify newsletter field when user is loggedin.
Given I navigate to the homepage
And I click on profile icon from header
And I enter "<email>" in email textbox
And I enter "<password>" in password textbox
When I click on submit button
Then I logged in successfully
Examples:
|email|password|
|aditya.pare+auto@akqa.com|Test1234|


Scenario: login to site using Utils
Given I navigate to the homepage
And I login to site with valid credentials
Then I logged in successfully
