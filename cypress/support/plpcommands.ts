///<reference types ="cypress-iframe" />
Cypress.Commands.add('clickFirstProduct', Product => { 
    
     cy.get(Product).first().click();
    })
  