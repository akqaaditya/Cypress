Feature: Checkout Scenarios

@Sanity @Regression checkout

Scenario: Verify CC checkout for loggedin user
Given User is already logged in 
And User Redirect to PDP URL
When User click on the Add To Bag
And User click on the Go to bag navigation banner
And User click on checkout
And User click on choose delivery option
And User Enter Credit Card details 
And User click on Pay Button
Then User Verify order successfully placed 


Scenario: Verify Paypal checkout for loggedin user
Given User is already logged in 
And User Redirect to PDP URL
When User click on the Add To Bag
And User click on the Go to bag navigation banner
And User click on checkout
And User click on choose delivery option
And User select paypal radio button 
And User click on Pay paypal Button
Then User Verify order successfully placed 