const

newsArrow = '.iwc-fnl-button.link',
newsLetterFname = '#my-account-newsletter-registration_firstName1',
newsLetterLname = '#my-account-newsletter-registration_lastName1',
newsLetterEmail = '#my-account-newsletter-registration_email',
newsLetterConfirmmail= '#confirm-my-account-newsletter-registration_email',
newsLetterPrivacy = "label[for='contactByBrand']",
newsLetterSubscribe = "input[value='Subscribe']",
confirmText = "div[class='iwc-newsletterregister-success-block iwc-newsletterregister-regular-success'] div[class='iwc-newsletterregister-success-heading']",
newsEmailBox ='#iwc-fnl-email'



class NewsLetterRegister {

getNewsLetterArrow = () => {

    return cy.get(newsArrow)
}
getFirstName = () => {
 
    return cy.get(newsLetterFname)

}
getLastName = () => {
 
    return cy.get(newsLetterLname)

}
getEmail = () => {
 
    return cy.get(newsLetterEmail)

}
getConfirmEmail = () => {
 
    return cy.get(newsLetterConfirmmail)

}
getPrivacyCheckBox = () => {
 
    return cy.get(newsLetterPrivacy)

}
getSubscribeCta = () => {
 
    return cy.get(newsLetterSubscribe)

}
enterEmail = () => {

    return cy.get(newsEmailBox)
}

getConfirmText = () => {

   return cy.get(confirmText)
}

}

export default NewsLetterRegister
