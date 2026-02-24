/// <reference types="cypress"/>

it('Google Search', () =>{
    cy.visit("https://www.google.com")

    // cy.get('[name="q"]').type('Automation Step by Step')

    // cy.contains('Google Search').click()

    //equivalent to above is
    cy.get('[name="q"]').type('Automation Step by Step{Enter}')//press enter

    cy.wait(3000)

    cy.contains('Videos',{timeout:7000}).click()
    
})

/*cy is cypress command with all the methods */