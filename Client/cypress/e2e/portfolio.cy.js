// E2E tests: Cypress opens the real portfolio in a browser and uses it like a visitor
describe('Portfolio App - E2E', () => {
  it('opens the Home page', () => {
    cy.visit('/')
    cy.contains('h1', 'Welcome to my portfolio!')
    cy.contains('Hi, I am Seemab Qureshi')
  })

  it('moves between pages with the navbar', () => {
    cy.visit('/')

    cy.get('.nav-links').contains('About').click()
    cy.url().should('include', '/about')
    cy.contains('h1', 'About Me')

    cy.get('.nav-links').contains('Services').click()
    cy.url().should('include', '/services')
    cy.contains('h1', 'Services')

    cy.get('.nav-links').contains('Contact').click()
    cy.url().should('include', '/contact')
    cy.contains('h1', 'Contact Me')
  })

  it('sends a message from the Contact form', () => {
    cy.visit('/contact')

    cy.get('#firstname').type('Cypress')
    cy.get('#lastname').type('Tester')
    cy.get('#contactNumber').type('4165551234')
    cy.get('#email').type('cypress@test.com')
    cy.get('#message').type('Hello! This message was sent by a Cypress E2E test.')
    cy.get('button[type=submit]').click()

    // after sending, the app goes back to the Home page
    cy.url().should('eq', Cypress.config().baseUrl + '/')
  })
})
