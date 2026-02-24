
/// <reference types="cypress-downloadfile"/>

it('File upload Test',function(){
    cy.visit("https://trytestingthis.netlify.app/")
    cy.get('[name="myfile"]').attachFile('Screenshot 2026-01-20 125246.png')
})

it('File Download Test',()=>{
    cy.downloadFile('https://upload.wikimedia.org/wikipedia/en/a/a9/Example.jpg','mydownloads','example.jpg','MyCustomAgentName')
})