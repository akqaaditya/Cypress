const
firstName = "#iwc-contact-us-form_firstName1",
lastName = "#iwc-contact-us-form_lastName1",
email = "#iwc-contact-us-form_email",
MobileNumber = "#iwc-contact-us-form_phoneNumber",
message = "#iwc-contact-us-form_message",
privacyPolicy = ".base-forms-checkbox-label ",
submitMessage = ".base-js-submit-button",
successMsg = ".iwc-contactus-success-heading"

class ContactsUsSubmit {
  static getFnameTextBox() {
    throw new Error('Method not implemented.')
  }



    getFnameTextBox() {
        return cy.get(firstName).click()
    }
    getLnameTextBox() {
        return cy.get(lastName).click()
    }
    getEamilTextBox() {
        return cy.get(email).click()

    }
    getMobileTextBox() {
        return cy.get(MobileNumber).click()
   }
   getMessageText() {
    return cy.get(message).click()
   }
   getPrvacyPolicyCheckbox() {
    return cy.get(privacyPolicy).click()

   }
   getSubmitButton() {
    return cy.get(submitMessage).click().wait(100)

  }
submitSuccess()
 {

return cy.get(successMsg).should('contain.text','Your message has been sent successfully.')

}
}

export default ContactsUsSubmit

