
/// <reference types="Cypress" />
import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import HomePage from '../../../../pageObject/functional/homePage'
import AddressBook from '../../../../pageObject/functional/addressBook'
import genericUtil from '../../../../utils/genericUtil'
import UrlUtils from '../../../../utils/pageUrlUtil'

const homePage = new HomePage()

const addressBook = new AddressBook ()

beforeEach(() =>{
  cy.fixture('createAccount.json').then(function (data) {
    this.data = data
  })
  cy.fixture('addressBook.json').then(function (addressdata) {
    this.addressdata = addressdata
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

    addressBook.getResidence().type(this.addressdata.Addresslabel)
    addressBook.getSalutation().select("Mr.")
    addressBook.getFirstName().type(this.addressdata.firstName)
    addressBook.getLastName().type(this.addressdata.lastName)
    addressBook.getStreetNumber().type(this.addressdata.streetNumber)
    addressBook.getStreetName().type(this.addressdata.streetName)
    addressBook.getCity().type(this.addressdata.city)
    addressBook.getState().select(this.addressdata.state)
    addressBook.getZipCode().type(this.addressdata.zipCode)
    addressBook.getPhone().type(this.addressdata.phoneNumber)

  });
  
  When('The user clicks on the Save Address button', () => {
    addressBook.getSubmit().click({timeout:3000})
  });
  
  Then('A success message should be displayed', () => {
    addressBook.getconfirm().should('be.visible')
  });

