<<<<<<< HEAD
const
    surveyFormiFrame = '.nr-embed__dotdigital iframe._lpSurveyEmbed',
    surveyFormName = 'input#textbox-1',
    surveyFormEmail = 'input#textbox-2',
    submitButton = 'input.paging-button-submit[type="button"]',
    podbeaniFrame = "#embed-1d5264da9b iframe.nr-embed__podbean",
    podBeanTitle= 'h2>a',
    podBeanImage= "a>img[alt='Episode logo']",
    testiFrame='#courses-iframe',
    testTitle='a.btn-min-block',
    testTag='.item.active>img'


class aral {

    static getsurveyFormiFrame = () => {
        return surveyFormiFrame
    }
    static getpodBeaniFrame = () => {
        return podbeaniFrame
    }
    static getnameField = () => {
        return surveyFormName
    }
    static setnameField = () => {
        return cy.get(surveyFormName)
    }
    static getEmailField = () => {
        return surveyFormEmail
    }
    static EmailField = () => {
        return cy.get(surveyFormEmail)
    }
    static getsubmitButton = () => {
        return submitButton
    }
    static getpodBeanTitle = () => {
        return podBeanTitle
    }
    static podBeanTitle = () => {
        return cy.get(testTitle)
    }
    static gettestTag = () => {
        return podBeanTitle
}
}

=======
const
    surveyFormiFrame = '.nr-embed__dotdigital iframe._lpSurveyEmbed',
    surveyFormName = 'input#textbox-1',
    surveyFormEmail = 'input#textbox-2',
    submitButton = 'input.paging-button-submit[type="button"]',
    podbeaniFrame = "#embed-1d5264da9b iframe.nr-embed__podbean",
    podBeanTitle= 'h2>a',
    podBeanImage= "a>img[alt='Episode logo']",
    testiFrame='#courses-iframe',
    testTitle='a.btn-min-block',
    testTag='.item.active>img'


class aral {

    static getsurveyFormiFrame = () => {
        return surveyFormiFrame
    }
    static getpodBeaniFrame = () => {
        return podbeaniFrame
    }
    static getnameField = () => {
        return surveyFormName
    }
    static setnameField = () => {
        return cy.get(surveyFormName)
    }
    static getEmailField = () => {
        return surveyFormEmail
    }
    static EmailField = () => {
        return cy.get(surveyFormEmail)
    }
    static getsubmitButton = () => {
        return submitButton
    }
    static getpodBeanTitle = () => {
        return podBeanTitle
    }
    static podBeanTitle = () => {
        return cy.get(testTitle)
    }
    static gettestTag = () => {
        return podBeanTitle
}
}

>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
export default aral