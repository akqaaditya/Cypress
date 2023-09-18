
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import AddressBook from '../../../../pageObject/functional/addressBook'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'

const homePage = new HomePage()

const addressBook = new AddressBook ()

let addressData

beforeEach(() =>{
  cy.fixture('createAccount.json').then(function (data) {
    this.data = data
  })
  cy.fixture('addressBook.json').then(function (addressdata) {
    addressData = addressdata
  })

  });
 Given('User is already logged in', function() {
    UrlUtils.getIWChomePageUrl()
    genericUtil.login(this.data.loginEmail,this.data.loginPwd) 
  });
  
  When('User click on my profile icon and select addressbook', () => {

    addressBook.getprofile().click().wait(1000);

    addressBook.getAddressLink().click();
    
  });
  
  When('The user clicks on the Add Address button', () => {
    addressBook.getAddAddressCta().click({timeout:3000})
  });
  
  When('User enter the details',function() {

    addressBook.getResidence().type(addressData.Addresslabel)
    addressBook.getSalutation().select("Mr.")
    addressBook.getFirstName().type(addressData.firstName)
    addressBook.getLastName().type(addressData.lastName)
    addressBook.getStreetNumber().type(addressData.streetNumber)
    addressBook.getStreetName().type(addressData.streetName)
    addressBook.getCity().type(addressData.city)
    addressBook.getState().select(addressData.state)
    addressBook.getZipCode().type(addressData.zipCode)
    addressBook.getPhone().type(addressData.phoneNumber)

  });
  
  When('The user clicks on the Save Address button', () => {
    addressBook.getSubmit().click({timeout:3000})
  });
  
  Then('A success message should be displayed', () => {
    addressBook.getconfirm().should('be.visible')
  });

