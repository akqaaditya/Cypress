<<<<<<< HEAD

Feature: Login Scenarios
@Sanity @Regression @login

Scenario Outline: Login with valid credentials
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
=======

Feature: Login Scenarios
@Sanity @Regression @login

Scenario Outline: Login with valid credentials
Given I navigate to the homepage
And I click on profile icon from header
And I enter "<email>" in email textbox
And I enter "<password>" in password textbox
When I click on submit button
Then I logged in successfully
Examples:
|email|password|
|vca.uat++mobiletest@gmail.com|Test@1234|

Scenario: login to site using Utils
Given I navigate to the homepage
And I login to site with valid credentials
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
