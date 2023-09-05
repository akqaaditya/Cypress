<<<<<<< HEAD
    const profileIcon = ':nth-child(4) > .vca-sm-list .vca-lightbox-trigger > .vca-icn-profile',
     emailFiled = '#login-form-ajax_j_username',
     password = '#login-form-ajax_j_password',
     submitButton = '.auto-test-forms-button-submit[value="Submit"]',
     myaccountHeading = '.vca-ma-parent.vca-section',
     createAccountTab = '[type="button"].vca-register-tab',
     locationDropdown = 'select[name="fn_country"]>option',
     createAccountEmail = '#login-form-ajax-ww_j_username',
     createAccountPwd = '#login-form-ajax-ww_j_password',
     createAccountSubmitButton = '.base-js-submit-button[value="Submit"]'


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
  
=======
    const profileIcon = ':nth-child(4) > .vca-sm-list .vca-lightbox-trigger > .vca-icn-profile',
     emailFiled = '#login-form-ajax_j_username',
     password = '#login-form-ajax_j_password',
     submitButton = '.auto-test-forms-button-submit[value="Submit"]',
     myaccountHeading = '.vca-ma-parent.vca-section',
     createAccountTab = '[type="button"].vca-register-tab',
     locationDropdown = 'select[name="fn_country"]>option',
     createAccountEmail = '#login-form-ajax-ww_j_username',
     createAccountPwd = '#login-form-ajax-ww_j_password',
     createAccountSubmitButton = '.base-js-submit-button[value="Submit"]'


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
  
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
  export default HomePage