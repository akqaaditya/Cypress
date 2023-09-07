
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
    createAccountSubmitButton = '.base-js-submit-button',
    confirmPass = "#confirm-iwc-register-form_password",
    regisconfirm = "div[class='iwc-account-confirmation'] p:nth-child(2)"
    

   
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
        return cy.get(createAccountSubmitButton).wait(100)
    }
    getConfirmPassword= () =>{
        return cy.get(confirmPass)
    }

    getRegistration= ()=>{
      return cy.get(regisconfirm)
    
    }
}

export default HomePage