/// <reference types="cypress"/>

before(function(){
    cy.fixture('example.json').as('test_data')// alias name
})

it('Read files using fixture',function(){
    cy.fixture('example').then((data)=>{
        cy.log(data.name)
        cy.log(data.email)
    }) // output from fixture goes to variable called data

    cy.log(this.test_data.name)
    // if file directly under fixtures folder directly give the name of the file
})

it('Read file using readFile()', function () {
    cy.readFile('cypress/fixtures/example.json').then((data) => {
        expect(data.name).to.exist
        expect(data.email).to.exist
    })
})

it('write file Demo',function(){
    //if no path then created in root folder
    cy.writeFile('sample.txt',"Hello I am Bhawneet\n")
    cy.writeFile('sample.txt',"Hello I am Bhawneet Singh", {flag:'a+'})// to append in existing file not overwrite
    // overwrite the prev statement
})