it('Assertions Demo',()=>{
    cy.visit('https://example.cypress.io')

    cy.contains('get').click()
//// implicit assertions
    // cy.get('#query-btn')
    // .should('contain','Button')
    // .should('have.class','query-btn')
    // .should('be.visible')
    // .should('be.disabled')

    cy.get('#query-btn')
        .should('contain','Button')
        .and('have.class','query-btn')
        .and('be.visible')
        .and('be.enabled')

    // same to above

    // there is a button with id query-btn and has text Button have.class means has a class
    // visible therefore no error
    // not disabled therefore error

//////explicit assertions
    expect(true).to.be.true

    // assert.equal(4,5,'NOT EQUAL')
    //////check if 4 == 5 if not equal then error is NOT EQUAL

    assert.equal(4,4,"NOT EQUAL")

    assert.equal(4,'4',"NOT EQUAL")
    // No error as no type check

    assert.strictEqual(4,'4',"NOT EQUAL")
    // strict check along with number also type

    
})