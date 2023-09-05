<<<<<<< HEAD
const { defineConfig } = require("cypress");


module.exports = defineConfig({

  "viewportWidth": 1920,
  "viewportHeight": 1080,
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
=======
const { defineConfig } = require("cypress");


module.exports = defineConfig({

  "viewportWidth": 1920,
  "viewportHeight": 1080,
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
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
