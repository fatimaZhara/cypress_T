
describe('login test cases', function () {

    it('login with valid name and valid password', function () {
        cy.visit('https://practicetestautomation.com/practice-test-login/');

        cy.get('#username').type('student', { delay: 100 });
        cy.get('#password').type('Password123', { delay: 100 });
        cy.get('#submit').click();

    })

    it('login with invalid name and invalid password', function () {
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('#username').type(' incorrectUser ', { delay: 100 });
        cy.get('#password').type('Password123', { delay: 100 });

        cy.get('#submit').click();


    })

    it('login with valid name and invalid password', function () {

        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('#username').type('student', { delay: 100 });
        cy.get('#password').type(' incorrectPassword ', { delay: 100 });
        cy.get('#submit').click();



    })

    it('login with invalid name and invalid password', function () {
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('#username').type(' incorrectUser ', { delay: 100 });
        cy.get('#password').type(' incorrectPassword ', { delay: 100 });
        cy.get('#submit').click();


    })




})