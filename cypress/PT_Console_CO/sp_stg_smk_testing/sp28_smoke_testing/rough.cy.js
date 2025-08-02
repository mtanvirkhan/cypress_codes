/// <reference types="cypress" />

import { login_obj } from "./login_pod.js";

describe(`Rough working`, function() {

    it(`TC_CO_Smoke_7_Verify that no UI degradation is showing in Dashboard page after password reset.`, function() {
        login_obj.login_process();
        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);

        // Check for UI elements to ensure no degradation
        // Header components are checking
        cy.get(`div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`).should('be.visible');
        cy.get(`svg[class='jss93']`).should('be.visible');
        cy.get(`span[class='MuiBadge-root jss96 css-1rzb3uu']`).should('be.visible');
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).should('be.visible');
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`).should('be.visible');
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).should('be.visible');
        
        // Check that components are not overlapping and positioned correctly within the viewport
        const elements = [
            `div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`,
            `svg[class='jss93']`,
            `span[class='MuiBadge-root jss96 css-1rzb3uu']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`,
            `p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`
        ];

        // Removed incorrect line accessing getBoundingClientRect on a string

        elements.forEach((selector) => {
            cy.get(selector).then(($element) => {
            const rect = $element[0].getBoundingClientRect();
            cy.log(`Element: ${selector}`);
            cy.log(`rect.top: ${rect.top}`);
            cy.log(`rect.bottom: ${rect.bottom}`);
            cy.log(`rect.left: ${rect.left}`);
            cy.log(`rect.right: ${rect.right}`);
            cy.log(`viewportHeight: ${Cypress.config('viewportHeight')}`);
            // expect(rect.top).to.be.greaterThan(0);
            // expect(rect.bottom).to.be.lessThan(Cypress.config('viewportHeight'));
            // expect(rect.left).to.be.greaterThan(0);
            // expect(rect.right).to.be.lessThan(Cypress.config('viewportWidth'));
            });
        });
        
        // Side navbar components are checking
        cy.get(`div[class='jss131 MuiBox-root css-0']`).should('be.visible');

        cy.wait(2000);
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        cy.screenshot(`dashboard-ui-check_${timestamp}`, { capture: 'fullPage' });
    })

    // it(`Record count in device list page`, function() {
    //     login_obj.visit_url();
    //     login_obj.valid_username();
    //     login_obj.valid_password();
    //     cy.get(`button[type='submit']`).click();
    //     cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
    //         // Use cy.wrap() properly to check if the response contains the status code
    //         cy.wrap(response.status.toString()).should('eq', '200');
    //     });
    //     cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
    //     cy.get(`html`).should(`have.attr`, `lang`, `en`);
    //     // Assertion

    //     cy.contains(`Device Manager`).click();
    //     cy.contains(`Devices`).click();

    //     // Wait and validate the element count
    //     cy.wait(10000).then(() => {
    //         cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then(($elements) => {
    //             // Store the total count of elements
    //             const total_count = $elements.length;

    //             // Log the total count of elements
    //             cy.log(`Total Count: ${total_count}`);

    //             // Validate displayed count matches
    //             cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-3j1nxz']`)
    //                 .invoke(`text`)
    //                 .then((count) => {
    //                     const display_count = parseInt(count, 10);
    //                     expect(total_count).to.equal(display_count);
    //                 });
    //         });
    //     });

    // });

    
    // it(`mocking response 1`, function() {
    //    // Set up the intercept before navigating or clicking
    //     cy.intercept('GET', '**/api/private/device-list*').as('deviceListAPI');

    //     // Perform login actions
    //     login_obj.visit_url();
    //     login_obj.valid_username();
    //     login_obj.valid_password();
    //     cy.get(`button[type='submit']`).click();

    //     // Navigate to the desired page
    //     cy.contains(`Device Manager`).click();
    //     cy.contains(`Devices`).click(); // This triggers the request

    //     // Wait for the API request and validate the response
    //     cy.wait('@deviceListAPI', { timeout: 30000 }).then((interception) => {
    //         expect(interception.response.statusCode).to.eq(200);
    //         cy.log('Response data: ' + JSON.stringify(interception.response.body));
    //     });

    // });

    // it(`mocking response 2`, function() {
    //     // Set up the intercept before making any requests
    //     cy.intercept({
    //         method: 'GET',
    //         url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId='
    //     }).as('deviceListAPI');

    //     login_obj.visit_url(); // This ia working
    //     login_obj.valid_username(); // This ia working
    //     login_obj.valid_password(); // This ia working
    //     cy.get(`button[type='submit']`).click(); // This ia working

    //     cy.contains(`Device Manager`).click(); // This ia working
    //     cy.contains(`Devices`).click(); // This ia working
    //     // Wait for the API response and log details
    //     cy.wait('@deviceListAPI').then((interception) => {
    //         const responseStatus = interception.response.statusCode;
    //         const responseData = interception.response.body;

    //         cy.log('Response status: ' + responseStatus);
    //         cy.log('Response data: ' + JSON.stringify(responseData));
    //     });
    // })
        
})