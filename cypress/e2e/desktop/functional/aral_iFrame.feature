Feature: iFrame Scenarios

@Sanity @Regression @iframe

Scenario: Validate iframe is visible and submitting survey form
Given I navigate to the aral online service page
And I see service form
And I enter name in survey form
And I enter email ID 
When I click Submit button
Then I succesfully able to submit the form

@Sanity @Regression @iframe

Scenario: Verify the podbean iframe is diaplaying
Given I navigate to the aral online service page
And I see podbean
And I see podbean title
And I see podbean image
