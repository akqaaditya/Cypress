
Feature: Cookie Modal
@Sanity @Regression @cookie_modal

Scenario: Display cookie banner
Given I navigate to castrol site
When I see cookie banner
Then I see cookie banner heading

@Sanity @Regression @cookie_modal
Scenario: Accepting Cookie Modal
Given I navigate to castrol site
And I see cookie banner
When I accept cookie modal
Then cookie modal disappears