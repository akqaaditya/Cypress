<<<<<<< HEAD

const
    profileIcon = "(//span[@class='iwc-icn-profile'])[2]",
    emailField = '#iwc-login-form_j_username',
    password = '#iwc-login-form_j_password',
    submitButton = '.base-js-submit-button',
    myaccountHeading = '.iwc-sm-item.iwc-service-user.iwc-account-menu-item.iwc-logged-in',
    createAccountTab = '.iwc-register-button',
    createAccountFN = '#iwc-register-form_firstName1',
    createAccountLN = '#iwc-register-form_lastName1',
    locationDropdown = 'select[name="website_ country"]',
    createAccountEmail = '#iwc-register-form_email',
    createAccountPwd = '#iwc-register-form_password',
    createAccountSubmitButton = '.base-js-submit-button[value="CREATE AN ACCOUNT"]',
    confirmPass = "#confirm-iwc-register-form_password"

   
class HomePage {


    getProfileIcon = () => {
        return cy.xpath(profileIcon)
    }

    getEmailTextBox() {
        return cy.get(emailField)
    }
    getPasswordTextBox() {
        return cy.get(password)
    }
    getSubmitButton() {
        return cy.get(submitButton)

    }
    getmyAccountHeading = () => {
       return cy.get(myaccountHeading).should('be.visible',{force:true})
    }
    getCreatAccountTab = () => {
        return cy.get(createAccountTab)
    }
    getcreateAccountFN = () => {
        return cy.get(createAccountFN)
    }
    getcreateAccountLN = () => {
        return cy.get(createAccountLN)
    }
    getlocationDropdown = () => {
        return cy.get(locationDropdown)
    }
    getscrollcreateAccountEmail = () => {
        return createAccountEmail
    }

    getcreateAccountEmail = () => {
        return cy.get(createAccountEmail)
    }
    getcreateAccountPassword = () => {
        return cy.get(createAccountPwd)
    }
    getcreateAccountSubmitButton = () => {
        return cy.get(createAccountSubmitButton)
    }
    getConfirmPassword= () =>{
        return cy.get(confirmPass)
    }
}

=======

const
    profileIcon = ':nth-child(4) > .vca-sm-list .vca-lightbox-trigger > .vca-icn-profile',
    emailField = '//input[@id="login-form-ajax_j_username"]',
    password = '#login-form-ajax_j_password',
    submitButton = '.auto-test-forms-button-submit[value="Submit"] ',
    myaccountHeading = '.vca-ma-parent.vca-section',
    createAccountTab = '.vca-register-tab',
    createAccountFN = 'input[name="first_name1"]',
    createAccountLN = 'input[name="last_name1"]',
    locationDropdown = 'select[name="website_ country"]',
    createAccountEmail = 'input[name="email_address"]',
    createAccountPwd = 'input[name="password"]',
    createAccountSubmitButton = '.base-js-submit-button[value="CREATE AN ACCOUNT"]'


class HomePage {


    getProfileIcon = () => {
        return cy.get(profileIcon)
    }

    getEmailTextBox() {
        return cy.xpath(emailField)
    }
    getPasswordTextBox() {
        return cy.get(password)
    }
    getSubmitButton() {
        return cy.get(submitButton)

    }
    getmyAccountHeading = () => {
        return myaccountHeading
    }
    getCreatAccountTab = () => {
        return cy.get(createAccountTab)
    }
    getcreateAccountFN = () => {
        return cy.get(createAccountFN)
    }
    getcreateAccountLN = () => {
        return cy.get(createAccountLN)
    }
    getlocationDropdown = () => {
        return cy.get(locationDropdown)
    }
    getscrollcreateAccountEmail = () => {
        return createAccountEmail
    }

    getcreateAccountEmail = () => {
        return cy.get(createAccountEmail)
    }
    getcreateAccountPassword = () => {
        return cy.get(createAccountPwd)
    }
    getcreateAccountSubmitButton = () => {
        return cy.get(createAccountSubmitButton)
    }
}

>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
export default HomePage