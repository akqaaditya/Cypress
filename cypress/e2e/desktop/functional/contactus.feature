Feature: Contactus Form

@Sanity @Regression @registration

Scenario: Verify user is able to submit contactus form
Given user is on the contactus page
When user enter first name 
And user enter last name
And user enter email in email textbox
And user enter mobile number in textbox
And user enter message in textbox
And user click on the privacy policy checkbox
And user click on send my message button
Then user successfully sent message