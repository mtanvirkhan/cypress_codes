// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347_on_test.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./pod.js";

describe(`SP28 CONDEV-9347`, function() {
    it(`TC_1_Verify that, Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Max number of character for Name is 256.' is converted into Japanese according to the spec in Perdonal Profile.`, function() {
        pt_co_obj.login_process();
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).click(); // Clicking drop-down item
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div`).eq(0).click(); // Click Perdonal Profile
        cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`); // Personal Profile link
        //cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).click(); // Click Language drop-down
        //cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`Japanese`).click(); // Select Japanes language
        //cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium jss328 css-18a3hn3']`).click(); // Save
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`); // Reloading Personal Profile link
        cy.get(`div[class='MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd css-u7kgvd']`)
            .type(`sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss`)
        cy.get(`div[class='jss286 MuiBox-root css-0']`).scrollIntoView();
        cy.get(`div[class='jss286 MuiBox-root css-0'] p`).should(`be.visible`);
        cy.get(`div[class='jss286 MuiBox-root css-0'] p`).then(($el) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $el[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`div[class='jss286 MuiBox-root css-0'] p`).should(`contain`, `名前の最大文字数は256文字です`); // Assert the tooltip content
        pt_co_obj.logout_process();
    });
});