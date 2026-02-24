/// Page object model demo
import { LoginPage } from "./pages/login_page"

const loginPage = new LoginPage()

describe('All login tests', function () {

    beforeEach(function() {   // runs before each test
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    })

    it.only('Login with valid credentials', () => {   // only this test will run

        loginPage.enterUsername('Admin')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()
    })

    it.skip('Login with invalid username', () => {   // this test will be skipped

        loginPage.enterUsername('Admin1')
        loginPage.enterPassword('admin123')
        loginPage.clickLogin()
    })
})
