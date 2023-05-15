    const profileIcon = ':nth-child(4) > .vca-sm-list .vca-lightbox-trigger > .vca-icn-profile'
    const emailFiled = '#login-form-ajax_j_username'
    const password = '#login-form-ajax_j_password'
    const submitButton = '.auto-test-forms-button-submit[value="Submit"] '
    const myaccountHeading = '.vca-ma-parent.vca-section'
    const createAccountTab = '[type="button"].vca-register-tab'
    const locationDropdown = 'select[name="fn_country"]>option'
    const createAccountEmail = '#login-form-ajax-ww_j_username'
    const createAccountPwd = '#login-form-ajax-ww_j_password'
    const createAccountSubmitButton = '.base-js-submit-button[value="Submit"]'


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
    getLocation =() => {
        return cy.get(locationDropdown)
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