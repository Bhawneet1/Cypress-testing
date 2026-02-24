# 🚀 Cypress – Basic Setup Guide

This guide explains the essential steps to install and configure Cypress for end-to-end testing.

---

## 📌 Prerequisites
Make sure you have the following installed on your system:

- Node.js (Latest LTS recommended)
- npm (comes with Node.js)

---

## ⚙️ Cypress Installation Steps

Follow these commands in order to set up Cypress in your project.

### 1️⃣ Initialize a Node.js Project
```bash
npm init -y
```
### 2️⃣ Install Cypress
```bash
npx cypress install
```
### 3️⃣ Check Cypress Version
```bash
npx cypress -v
```
### 4️⃣ Verify Cypress Installation
```bash
npx cypress verify
```
### 5️⃣ Open Cypress Test Runner
```bash
npx cypress open
```
### 🛠 Cypress Configuration
```js
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    watchForFileChanges: false,
    defaultCommandTimeout: 4000,

    setupNodeEvents(on, config) {
      // Implement node event listeners here
    },
  },
});

```

### Page Object Model
we keep our objects and models away from our test scripts e.g. .get if change we have to manually change every where
efficient reusability
easier,efficient after doing changing

### To test login form
``` bash
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
```

### App actions
we have backdoor access to website that is whitebox left for the testers to test eg
showLoginModule : false ->
showLoginModule : true
to see the login module

### Group test in cypress
one test with valid credentials and one with invalid


### To run all the test cases
``` bash
npx cypress run
```

###
```bash
 npx cypress run --help
 npx cypress run -s .\cypress\e2e\assertionsdemo.cy.js -b chrome
```

### To run test in package.json in Scripts
```bash
npm run test

 PS Y:\cypress> npm run test

> cypress@1.0.0 pretest
> echo I am pretest

I am pretest

> cypress@1.0.0 test
> echo I am the test

I am the test

> cypress@1.0.0 posttest
> echo I am the posttest

I am the posttest
PS Y:\cypress> 
```
### To run with custom configurations
```bash
npx cypress run -s ./cypress/e2e/pomdemo.cy.js --config pageLoadTimeout=10000,watchForFileChanges=false
```

### For all info of the cypress
```bash
npx cypress info
```

### info about global cypress cache
```bash
npx cypress cache
```

### To cypress-file-upload
```bash
npm install --save-dev cypress-file-upload

then go to cypress/support/commands.js
and write at end
import 'cypress-file-upload'
```


### website for file upload
```bash
trytestingthis.netlify.app
```

### For Downloading
```bash
npm i cypress-downloadfile
then go to cypress/support/commands.js
and write at end
require('cypress-downloadfile/lib/downloadFileCommand')

https://github.com/Xvier/cypress-downloadfile

in cypress.config.js paste
const { defineConfig } = require("cypress");
const { downloadFile } = require('cypress-downloadfile/lib/addPlugin');

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        downloadFile
      });

      return config;
    },
  },
});



/// <reference types="cypress-downloadfile"/>

on top of test file
```

### Given link for download file
```js
cy.downloadFile('https://upload.wikimedia.org/wikipedia/en/a/a9/Example.jpg','mydownloads','example.jpg','MyCustomAgentName')
```