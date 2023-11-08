Feature: Verify Prodct details page
@Sanity @Regression 

Scenario: Verify call to buy CTA present 
Given User is on the PDP page 
Then user verify Call to but CTA Present

Scenario: Verify size guide is present
Given User is on the PDP page 
Then user verify size guide present 

Scenario: Verify watch reference is present
Given User is on the PDP page 
Then user verify the refference number of the watch

Scenario: Verify Call to enquire CTA present
Given User is on the PDP page 
Then user verify Call to enquire CTA present

Scenario: Verify Boutique appointment link is present
Given User is on the PDP page 
Then user verify Boutique appointment

Scenario: Verify sustaibility secion is present
Given User is on the PDP page 
Then user verify Boutique appointment

Scenario: Verify watch details section
Given User is on the PDP page 
Then user verify watch details section present

Scenario: Verify Case section watch details section
Given User is on the PDP page 
Then user verify watch details section present




When user click on the search arrow
Then user see result are successfully loaded
And user click on the any thumbnail
And user landed on buckle selection page and click on in buckle
Then user landed on strap result page and select any strap
And user click on add page for strap
Then User click on the Go to bag navigation banner
And User click on checkout
Then user enter email
And user click on continue
Then user select boutique tab
And user select boutique and cofirm
And user enter details billing address
Then user click on proceed payment
And user click on confirm address
And User Enter Credit Card details 
And User click on Pay Button
Then User Verify order successfully placed 


Scenario: Verify Search funcionlity for strap selector
Given User is on strap selector page
And User enter search keyword
When user click on the search arrow
Then user see result are successfully loaded


Scenario: Verify user able to search by click on collection
Given User is on strap selector page
When user click on collection
Then user see result are successfully loaded