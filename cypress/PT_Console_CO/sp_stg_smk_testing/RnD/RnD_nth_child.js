// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "../sp37_stg_testing/stg_pod.js";

describe(`STG Testing of SP35, smoke_sanity TC CO BO v11 STG (https://docs.google.com/spreadsheets/d/1UTi_0RIpsJ0TPzLDfQQY1aEpk7ZTnRRzubS2vBNFwB0/edit?gid=561936550#gid=561936550)`, function() {
    it('should visit the RnD page', function() {
        cy.visit(`/cypress/PT_Console_CO/smoke_sprint_testing/smoke_testing_sp35/RnD.html`);
        const column = 1; // Index of the 'Age' column if counting starts from 0
        const age = [];
        cy.get('table tr').each(($row) => {
            // Target the second cell in each row, where the ages are listed
            cy.wrap($row).find(`td:nth-child(${column + 1})`).then($cell => {
                cy.log($cell.text()); // Logs the text of each cell, should be the ages
                age.push($cell.text());
                cy.log(age.join(', '));
            });
        });
    });
});