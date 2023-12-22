Feature: Verify Product details page functionality
@Sanity @Regression 

Scenario: Verify call to buy CTA present 
Given User is on the PDP page 
Then the user verifies the call to buy CTA Present

Scenario: Verify size guide is present
Given User is on the PDP page 
Then user verifies size guide present 

Scenario: Verify watch reference is present
Given User is on the PDP page 
Then user verifies the reference number of the watch

Scenario: Verify Call to enquire CTA present
Given User is on the out of stoclPDP page 
Then user verifies call to enquire CTA present

Scenario: Verify Boutique appointment link is present
Given User is on the PDP page 
Then user verifies the boutique appointment link

Scenario: Verify sustainability section is present
Given User is on the PDP page 
Then user verifies sustainability section present

Scenario: Verify watch details section
Given User is on the PDP page 
Then user verifies the watch details section present

Scenario: Verify case tab of the watch details section
Given User is on the PDP page 
Then user verifies the case tab of the watch details section

Scenario: Verify care your watch heading present
Given User is on the PDP page 
Then user verifies heading present of care your watch

Scenario: Verify movement details are present 
Given User is on the PDP page 
When user click on the movement tab
Then user verifies the details of movement is present
