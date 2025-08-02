// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

describe(`each()`, function() {
    it('each()', function() {
        cy.visit(`http://127.0.0.1:3000/cypress/PT_Console_CO/sp_stg_smk_testing/sp37_stg_testing/RnD/RnD_each().html`);
        cy.get(`ul[id='list'] li`).each((element, index, list) => {
            cy.log(`li element ${index}: ${element.text()} (Total li elements: ${list.length})`); // Logs index, text, and total number of list items
        });
        cy.get(`ul[id='list']`).each((element, index, list) => {
            cy.log(`ul element ${index}: ${element.text()} (Total ul elements: ${list.length})`); // Logs index, text, and total number of list items
        });

        const items = [
            {
                values: [1, 2],
                expected: [56, 44]
            }
        ];
        items.forEach((item) => {
            item.values.forEach((value) => {
                cy.get(`p[id='num${value}']`).then((element) => {
                    cy.log(`p element num${value}: ${element.text()}`);
                    cy.wrap(element).should('have.text', item.expected[item.values.indexOf(value)]);
                });
            });
        })
    });
});