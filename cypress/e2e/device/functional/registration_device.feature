<<<<<<< HEAD

Feature: Registration_devices

@Sanity @Regression @registration_devices

Scenario: Creating a new account
Given I navigate to the homepage
And I click on profile icon from header
When I click on create account tab
And I enter first name and last name
And I select location from location dropdown
And I enter email in email textbox
And I enter password in password textbox
And I click on submit button
=======

Feature: Registration_devices

@Sanity @Regression @registration_devices

Scenario: Creating a new account
Given I navigate to the homepage
And I click on profile icon from header
When I click on create account tab
And I enter first name and last name
And I select location from location dropdown
And I enter email in email textbox
And I enter password in password textbox
And I click on submit button
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
Then I am successfully able to create account