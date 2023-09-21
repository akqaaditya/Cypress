const
addToBag = "//button[normalize-space()='Add to bag']",
goTobag = "//a[normalize-space()='Go to bag']",
checkOut= "button[title='Checkout']",
deliveryOpition = "input[value='Choose Delivery Options']",

ccNum = "//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedCardNumber')]",
adfrmaeccnum = "iframe[title='Iframe for secured card number']",
expireyDate = "iframe[title='Iframe for secured card expiry date']",
cvccode =    "iframe[title='Iframe for secured card security code']",                     
nameOncard ="input[name='holderName']",
payCta ="//button[@class='adyen-checkout__button adyen-checkout__button--pay']",
selectpaypal = "//li[@class='adyen-checkout__payment-method DropinComponent-module_adyen-checkout__payment-method__nWdwg adyen-checkout__payment-method--paypal adyen-checkout__payment-method--credit paypal-9211262e-f37a-4d86-946d-ec1c1bb9f3a7 ']//div[@class='adyen-checkout__payment-method__header']",
orderconfirmation = ".base-ocmh-title",
cardcss = "input[aria-label='Card number']",
expiryinput = "input[aria-label='Expiry date']",
cvvInput = "input[aria-label='Security code']"


class CheckOut {


    getAddToBag = () => {

        return cy.xpath(addToBag)
    }
    getCheckoutCta = () => {
     
        return cy.get(checkOut)
    
    }
    getDeliveryOption = () => {
     
        return cy.get(deliveryOpition)
    
    }


    getCcNumber = () => {
     
        return cardcss

    
    }
    getExpireyDate = () => {

        return cy.get(expireyDate)
    
    }
    getCvcCode = () => {
     
        return cy.get(cvccode)
    
    }
    getCardName = () => {
     
        return cy.xpath(nameOncard)
    }
    getSubmitPaymentCC = () => {
     
        return cy.xpath(payCta)
  }
  getGotoBag  = () => {

    return cy.xpath(goTobag)
  } 

  getorderconfirmation = () => {
  
    return orderconfirmation

  }
  getExpiryinput = () =>{
  
    return expiryinput

  }

  getCvvinput = () =>{
  
    return cvvInput
  }

}
export default CheckOut
