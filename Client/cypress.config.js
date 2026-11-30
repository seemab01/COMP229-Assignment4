// Cypress settings for the E2E (end to end) tests
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5174', // the React app started with "npm run dev"
    supportFile: false,
  },
  video: true, // saves a recording of the test run in cypress/videos
})
