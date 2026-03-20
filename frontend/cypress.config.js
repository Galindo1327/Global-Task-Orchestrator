const { defineConfig } = require('cypress');

// Cypress E2E setup for local Docker/Dev execution.
module.exports = defineConfig({
  e2e: {
    // Frontend URL under test.
    baseUrl: 'http://localhost:4200',
    // Discover all JS/TS spec files inside cypress/e2e.
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',
    // No support file needed for this small technical test.
    supportFile: false,
    // Disable videos to keep runs faster and lightweight.
    video: false,
  },
});
