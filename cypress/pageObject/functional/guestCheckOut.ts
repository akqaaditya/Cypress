const
guestemail = "#checkout-login-unified-form_j_username",
guestoldemail = "#checkout-guest-form_guestEmailId",
guestoldcontinue = "#checkout-guest-form > .form > .button-wrapper > .base-js-submit-button",
continuecta = "(//a[@id='checkout-login-unified-form_linkbutton'])[1]",
boutiquetab =".base-cods-link[aria-controls='tab-boutique-pickup']",
selectboutique = "div[title='IWC Schaffhausen Boutique – Costa Mesa'] img",
confrimboutique = ".base-cbpc-confirm.base-forms-button",
billsalutation = "select[name='billing.salutation']",
billfirstname = "input[id='checkout-boutique-pickup-guest-user-form_billing.firstname']",
billlastname = "input[id='checkout-boutique-pickup-guest-user-form_billing.lastname']",
billstreetnumber = "input[id='checkout-boutique-pickup-guest-user-form_billing.streetnumber']",
billstreetname = "input[id='checkout-boutique-pickup-guest-user-form_billing.streetname']",
billcity = "input[id='checkout-boutique-pickup-guest-user-form_billing.city']",
billingzip ="//input[@id='checkout-boutique-pickup-guest-user-form_billing.zip']",
billingphone = "//input[@id='checkout-boutique-pickup-guest-user-form_billing.phone']",
billstate = "//select[@id='checkout-boutique-pickup-guest-user-form_billing.state']",
proccedpayment = "//input[@value='Proceed to payment']",
confirmaddress = "//div[contains(@class,'base-lightbox-content auto-test-lightbox-content')]//button[contains(@type,'button')][normalize-space()='Confirm Address']",


class GuestCheckout {

enterGuestEmail = () => {
  
  return  cy.get(guestoldemail)

}
continueGuest = () => {

    return  cy.get(guestoldcontinue) 
}
selectBoutiqueTab = () => {

    return  cy.get(boutiquetab) 
}
SelectBoutiqueMap = () => {

    return  cy.get(selectboutique)
}
confirmBoutique = () => {

    return  cy.get(confrimboutique)
}
selectSalutation = () => {

    return  cy.get(billsalutation)
    
}
enterBillFirstName = () => {

    return  cy.get(billfirstname)
}
enterBillLastName = () => {

    return  cy.get(billlastname)
}
enterBillStreet = () => {

    return  cy.get(billstreetnumber)
}
enterBillStreetName = () => {

    return  cy.get(billstreetname)
}
enterBillCity = () => {

    return   cy.get(billcity)
}
enterBillZip= () => {

    return  cy.get(billingzip)
}
enterBillPhone = () => {

    return  cy.get(billingphone)
}
clickProccedPayment = () => {

    return cy.get(proccedpayment)
}
confirmAddress = () => {

    return cy.get(confirmaddress)
}
selectState = () => {

    return  cy.xpath(billstate)
}

}

export default GuestCheckout