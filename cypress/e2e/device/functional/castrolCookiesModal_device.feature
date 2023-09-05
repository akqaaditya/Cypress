<<<<<<< HEAD

Feature: Cookie_Modal_devices
@Sanity @Regression @cookiemodal_devices

Scenario: Display cookie banner
Given I navigate to castrol site
When I see cookie banner
Then I see cookie banner heading

@Sanity @Regression @cookiemodal_devices
Scenario: Accepting Cookie Modal
Given I navigate to castrol site
And I see cookie banner
When I accept cookie modal
=======

Feature: Cookie_Modal_devices
@Sanity @Regression @cookiemodal_devices

Scenario: Display cookie banner
Given I navigate to castrol site
When I see cookie banner
Then I see cookie banner heading

@Sanity @Regression @cookiemodal_devices
Scenario: Accepting Cookie Modal
Given I navigate to castrol site
And I see cookie banner
When I accept cookie modal
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
Then cookie modal disappears