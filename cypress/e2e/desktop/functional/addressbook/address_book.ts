
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import AddressBook from '../../../../pageObject/functional/addressBook'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'


const homePage = new HomePage()

const addressBook = new AddressBook ()

beforeEach(() => {
    cy.fixture('createAccount.json').then(function (data) {
      this.data = data
    })
  });

Given('User is already logged in', function() {

    UrlUtils.getIWChomePageUrl()
    genericUtil.login(this.data.loginEmail,this.data.loginPwd)
  
   
  });
  
  When('user click on my profile icon and select addressbook', () => {

    addressBook.getprofile().click().wait(100);

    addressBook.getAddressLink().click();
    
  });
  
  When('the user clicks on the Add Address button', () => {
    addressBook.getAddAddressCta().click().wait(300)
  });
  

  When('the user selects the salutation from the drop-down as {string}', (salutation) => {

    addressBook.getResidence().type('home')
    addressBook.getSalutation().select(salutation)
    //cy.get('select[name="salutation"]').select(salutation);
  });
  
  When('user enter {string} as the first name', (firstName) => {
    addressBook.getFirstName().type(firstName)
  });
  
  When('user enter {string} as the last name', (lastName) => {
    addressBook.getLastName().type(lastName)
  });
  
  When('user enter {string} as the street number', (streetNumber) => {
    addressBook.getStreetNumber().type(streetNumber)
  });
  
  When('user enter {string} as the street name', (streetName) => {
    addressBook.getStreetName().type(streetName)
  });
  
  When('user enter {string} as the city', (city) => {
    addressBook.getCity().type(city)
  });
  
  When('user select {string} as the state', (state) => {
    addressBook.getState().select(state)
  });
  
  When('user enter {string} as the zip code', (zipCode) => {
    addressBook.getZipCode().type(zipCode)
  });
  
  When('user enter {string} as the phone number', (phoneNumber) => {
    addressBook.getPhone().type(phoneNumber)
  });
  
  When('the user clicks on the Save Address button', () => {
    addressBook.getSubmit().click().wait(200)
  });
  
  Then('a success message should be displayed', () => {
    addressBook.getconfirm().should('be.visible')
  });