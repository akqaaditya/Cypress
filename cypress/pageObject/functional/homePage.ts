
const 
    profileIcon = ':nth-child(4) > .vca-sm-list .vca-lightbox-trigger > .vca-icn-profile'
    const emailFiled = '#login-form-ajax_j_username'
    const password = '#login-form-ajax_j_password'
    const submitButton = '.auto-test-forms-button-submit[value="Submit"] '
    const myaccountHeading = '.vca-ma-parent.vca-section'
    const createAccountTab = '.vca-register-tab'
    const createAccountFN = 'input[name="first_name1"]'
    const createAccountLN = 'input[name="last_name1"]'
    const locationDropdown = 'select[name="website_ country"]'
    const createAccountEmail = 'input[name="email_address"]'
    const createAccountPwd = 'input[name="password"]'
    const createAccountSubmitButton = '.base-js-submit-button[value="CREATE AN ACCOUNT"]'


class HomePage {


 getProfileIcon = () => {
      //  return cy.get(searchBox)
      return cy.get(profileIcon)
  }
   //  static getProfileIcon = () =>{
   //     return cy.get(profileIcon)
   //  }

   getEmailTextBox()
    {
       return cy.get(emailFiled)
    }
    getPasswordTextBox()
    {
        return cy.get(password)
    }
    getSubmitButton()
    {
         return cy.get(submitButton)

    }
    getmyAccountHeading = () => {
        return myaccountHeading
    }
    getCreatAccountTab =() => {
        return cy.get(createAccountTab)
    }
   getcreateAccountFN =() => {
        return cy.get(createAccountFN)
    }
    getcreateAccountLN =() => {
        return cy.get(createAccountLN)
    }
    getlocationDropdown =() => {
        return cy.get(locationDropdown)
    }
    getscrollcreateAccountEmail =() => {
        return createAccountEmail
    }

    getcreateAccountEmail =() => {
        return cy.get(createAccountEmail)
    }
    getcreateAccountPassword =() => {
        return cy.get(createAccountPwd)
    }
    getcreateAccountSubmitButton =() => {
        return cy.get(createAccountSubmitButton)
    }
  }
  
  export default HomePage