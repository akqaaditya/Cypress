Cypress.Commands.add('switchToNewTab', () => {
    
    let originalWindow;
  
    cy.window().then((win) => {
      originalWindow = win;
    });
  
    // Wait for the new tab to open and switch to it
    cy.window().should('have.property', 'length').should('be.gt', 1); // Ensure there's more than one window/tab
    cy.window().then((win) => {
      // Loop through windows to find the new tab
      for (let i = 0; i < win.length; i++) {
        if (win[i] !== originalWindow) {
          // Switch to the new tab
          cy.wrap(win[i]).as('newTab');
          break;
        }
      }
    });
  
    // Perform actions in the new tab
    cy.get('@newTab').then((newTab) => {
      newTab.location.href; // Verify the URL to ensure you are in the new tab
    });
  });