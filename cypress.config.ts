const { defineConfig } = require("cypress");


module.exports = defineConfig({

  "viewportWidth": 1920,
  "viewportHeight": 1080,
  defaultCommandTimeout: 10000,
  chromeWebSecurity: false,
  env: {
    environment: "devPub",
  },

  reporter: 'mochawesome',
  reporterOptions: {
    reportPageTitle: 'Execution Report',
    charts: true,
    html: true
  },

  e2e: {
    setupNodeEvents(on, config) {
    require('cypress-mochawesome-reporter/plugin')(on)
    
    return require('./cypress/plugins/index.ts')(on, config)
     
    },
    specPattern:'cypress/e2e/**/*.feature',
  },
});
