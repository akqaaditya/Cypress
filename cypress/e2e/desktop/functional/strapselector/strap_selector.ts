
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import CheckOut from '../../../../pageObject/functional/checkOut'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'
import { realClick } from 'cypress-real-events/commands/realClick'




Given('User is on strap selector page', () => {
  // Add code to navigate to the strap selector page
});

Given('User enter search keyword', () => {
  // Add code to input search keyword
});

When('user click on the search arrow', () => {
  // Add code to click on the search arrow
});

Then('user see result are successfully loaded', () => {
  // Add code to verify that search results are loaded successfully
});

When('user click on collection', () => {
  // Add code to click on the collection
});

And('user click on any thumbnail', () => {
  // Add code to click on any thumbnail
});

And('user landed on buckle selection page and click on in buckle', () => {
  // Add code to navigate to the buckle selection page and click on in buckle
});

And('user landed on strap result page', () => {
  // Add code to verify that the user is on the strap result page
});

And('user click on add page for strap', () => {
  // Add code to click on the add button for the strap
});

And('User click on the Go to bag navigation banner', () => {
  // Add code to click on the Go to bag navigation banner
});

And('User click on checkout', () => {
  // Add code to click on the checkout button
});
