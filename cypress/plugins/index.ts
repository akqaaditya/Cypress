<<<<<<< HEAD
// ***********************************************************
// This example plugins/index.js can be used to load plugins
//
// You can change the location of this file or turn off loading
// the plugins file with the 'pluginsFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/plugins-guide
// ***********************************************************



// This function is called when a project is opened or re-opened

const browserify = require('@cypress/browserify-preprocessor')
const cucumber = require('cypress-cucumber-preprocessor').default
const resolve = require('resolve')
const allureWriter = require('@shelex/cypress-allure-plugin/writer')


module.exports = (on: (arg0: string, arg1: any) => void, config: { projectRoot: any; }) => {
    const options = {
      ...browserify.defaultOptions,
      typescript: resolve.sync('typescript', { baseDir: config.projectRoot }),
    }
    on('file:preprocessor', cucumber(options))
    allureWriter(on, config)
  return config;
=======
// ***********************************************************
// This example plugins/index.js can be used to load plugins
//
// You can change the location of this file or turn off loading
// the plugins file with the 'pluginsFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/plugins-guide
// ***********************************************************



// This function is called when a project is opened or re-opened

const browserify = require('@cypress/browserify-preprocessor')
const cucumber = require('cypress-cucumber-preprocessor').default
const resolve = require('resolve')


module.exports = (on: (arg0: string, arg1: any) => void, config: { projectRoot: any; }) => {
    const options = {
      ...browserify.defaultOptions,
      typescript: resolve.sync('typescript', { baseDir: config.projectRoot }),
    }
    on('file:preprocessor', cucumber(options))
  return config;
>>>>>>> 9a1ba3405c56a7205283e6adfaeb19f9d8108f4c
}