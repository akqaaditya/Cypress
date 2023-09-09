const 
profileicon = '.iwc-account-menu-item',
addressbooklink ="//div[@class='myaccountnavlinks']/ul/li[2]/a",
ctaaddaddress ='.iwc-address-add-btn.iwc-btn-med-primary-light',
reslabel = '#addressbook_shipping-label',
salutation = "//select[@id='addressbook_shipping.salutation']",
firstName = "//input[@id='addressbook_shipping.firstname']",
lastName = "//input[@id='addressbook_shipping.lastname']",
streetName = "//input[@id='addressbook_shipping.streetname']",
streetNumber = "//input[@id='addressbook_shipping.streetnumber']",
city = "//input[@id='addressbook_shipping.city']",
state = "//select[@id='addressbook_shipping.state']",
zipcode = "//input[@id='addressbook_shipping.zip']",
phone = "//input[@id='addressbook_shipping.phone']",
submit = "input[value='Save Address']",
confirm ='.iwc-address-content'


class AddressBook {

    getprofile = () => {

        return cy.get(profileicon)
    }
    getAddressLink = () => {
     
        return cy.xpath(addressbooklink)
    
    }
    getAddAddressCta = () => {
     
        return cy.get(ctaaddaddress)
    
    }
    getResidence = () => {
     
        return cy.get(reslabel)
    
    }
    getSalutation = () => {
     
        return cy.xpath(salutation)
    
    }
    getFirstName = () => {
     
        return cy.xpath(firstName)
    
    }
    getLastName = () => {
     
        return cy.xpath(lastName)
    
    }
    getStreetName = () => {
    
        return cy.xpath(streetName)
    }
    getStreetNumber = () => {
    
        return cy.xpath(streetNumber)
    }
    getCity = () => {
    
        return cy.xpath(city)
    }
    getState = () => {
    
        return cy.xpath(state)
    }
    getZipCode = () => {
    
        return cy.xpath(zipcode)
    }
    getPhone= () => {
    
        return cy.xpath(phone)
    }
    
    getSubmit = () => {
    
       return cy.get(submit)
    }
    
    getconfirm = () => {

        return cy.get(confirm)
    }

    }
    
    export default AddressBook
    
    
