const
addToBag = "//button[normalize-space()='Add to bag']",
goTobag = "//a[normalize-space()='Go to bag']",
checkOut= "button[title='Checkout']",
deliveryOpition = "input[value='Choose Delivery Options']",
//ccNum = ".adyen-checkout__field--cardNumber > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input",

ccNum = '.adyen-checkout__field--cardNumber > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input > .js-iframe',
//ccNum = "//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedCardNumber')]",
expireDate = '.adyen-checkout__field__exp-date > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input',
//expireDate ="//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedExpiryDate')]",
//cvccode = "//div[@class='gsf-holder']//input[starts-with(@id, 'adyen-checkout-encryptedSecurityCode')]",
cvccode = '.adyen-checkout__field__cvc > .adyen-checkout__label > .adyen-checkout__input-wrapper > .adyen-checkout__input > .js-iframe',
nameOncard ="//div[@class='adyen-checkout__input-wrapper']//input[starts-with(@id, 'adyen-checkout-holderName')]",
payCta ="//button[@class='adyen-checkout__button adyen-checkout__button--pay']"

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
    getCcNumber = function() {
     
        return cy.get(ccNum)
    
    }
    getExpireyDate = () => {
     
        return cy.get(expireDate)
    
    }
    getCvcCode = () => {
     
        return cy.xpath(cvccode)
    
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

}
export default CheckOut
