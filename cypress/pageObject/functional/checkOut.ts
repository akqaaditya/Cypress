const
addToBag = "//button[normalize-space()='Add to bag']",
goTobag = "//a[normalize-space()='Go to bag']",
checkOut= "button[title='Checkout']",
deliveryOpition = "input[value='Choose Delivery Options']",
<<<<<<< HEAD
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


=======

//cy.get('.adyen-checkout__payment-method--paypal > .adyen-checkout__payment-method__header')
//ccNum = ".adyen-checkout__field--cardNumber .adyen-checkout__label .adyen-checkout__input-wrapper .adyen-checkout__input",
//ccNum = 'span[data-cse='encryptedCardNumber']',
//ccNum = "span[class='adyen-checkout__input adyen-checkout__input--large adyen-checkout__card__cardNumber__input CardInput-module_adyen-checkout__input__11tlB']",
//ccNum = '.adyen-checkout__field--cardNumber > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input > .js-iframe',
ccNum = "//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedCardNumber')]",
adfrmaeccnum = "iframe[title='Iframe for secured card number']",
expireDate = '.adyen-checkout__field__exp-date > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input',
//expireDate ="//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedExpiryDate')]",
//cvccode = "//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedSecurityCode')]",
cvccode = '.adyen-checkout__field__cvc > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input > .js-iframe',
nameOncard ="//div[@class='adyen-checkout__input-wrapper']//input[starts-with(@id, 'adyen-checkout-holderName')]",
payCta ="//button[@class='adyen-checkout__button adyen-checkout__button--pay']",
selectpaypal = "//li[@class='adyen-checkout__payment-method DropinComponent-module_adyen-checkout__payment-method__nWdwg adyen-checkout__payment-method--paypal adyen-checkout__payment-method--credit paypal-9211262e-f37a-4d86-946d-ec1c1bb9f3a7 ']//div[@class='adyen-checkout__payment-method__header']"


>>>>>>> origin/strap-selector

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
     
<<<<<<< HEAD
        return cardcss
=======
        return cy.get(adfrmaeccnum)
>>>>>>> origin/strap-selector
    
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
