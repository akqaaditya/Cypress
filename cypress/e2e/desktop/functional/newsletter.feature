
Feature: Verify News letter
@Sanity @Regression 

Scenario: Verify newsletter field when user is loggedin.
Given User is already logged in 
And I click newsletter arrow from footer
And I click on privacy checkbox
When I click on subscribe button
Then newsletter subscribe successfully message displyed


Scenario: Verify newsletter for guest user
Given I navigate to the homepage
And I enter email
And I click newsletter arrow from footer
And I enter deatils in the form 
And I click on privacy checkbox
When I click on subscribe button
Then newsletter subscribe successfully message displyed

