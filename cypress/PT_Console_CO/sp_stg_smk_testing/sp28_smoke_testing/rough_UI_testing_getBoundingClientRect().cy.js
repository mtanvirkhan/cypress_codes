/// <reference types="cypress" />

import { login_obj, logout_obj, screenshot_obj } from "./login_pod.js";

describe(`Rough working`, function() {

    it(`TC_CO_Smoke_7_Verify that no UI degradation is showing in Dashboard page after password reset.`, function() {

        // Four type of assertion we can perform for UI testing:
        // 1. Each element visibility
        // 2. Compare each element position with with the VIEWPORT
        // 3. Compare each element position with the MOTHER element
        // 4. Using screenshot for visual regression testing 

        login_obj.login_process();

        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);

        // Check for UI elements to ensure no degradation

        // Header components are checking
        
        // 1. Each element visibility
        cy.get(`div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`).should('be.visible');
        cy.get(`svg[class='jss93']`).should('be.visible');
        cy.get(`span[class='MuiBadge-root jss96 css-1rzb3uu']`).should('be.visible');
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).should('be.visible');
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`).should('be.visible');
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).should('be.visible');
        
        // Check that components are not overlapping and positioned correctly within the viewport
        const selectors = [
            `div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`,
            `svg[class='jss93']`,
            `span[class='MuiBadge-root jss96 css-1rzb3uu']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`,
            `p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`
        ];

        // 2. Compare each element position with with the VIEWPORT

        selectors.forEach((selector) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            cy.get(selector).then(($element) => {
            const rect = $element[0].getBoundingClientRect();
            cy.log(`selector: ${selector}`);
            cy.log(`viewportHeight: ${viewportHeight}`);
            cy.log(`viewportWidth: ${viewportWidth}`);
            cy.log(`rect.top: ${rect.top}`);
            cy.log(`rect.bottom: ${rect.bottom}`);
            cy.log(`rect.left: ${rect.left}`);
            cy.log(`rect.right: ${rect.right}`);
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
            });
        });

        // 3. Compare each element position with the MOTHER element
        const sub_selectors = [
            `svg[class='jss93']`,
            `span[class='MuiBadge-root jss96 css-1rzb3uu']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`,
            `p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`
        ];

        cy.get(`div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`).then((motherElement) => {
            const motherRect = motherElement[0].getBoundingClientRect();
            sub_selectors.forEach((selector) => {
                cy.get(selector).then((element) => {
                    const rect = element[0].getBoundingClientRect();
                    expect(rect.top).to.be.greaterThan(motherRect.top);
                    expect(rect.bottom).to.be.lessThan(motherRect.bottom);
                    expect(rect.left).to.be.greaterThan(motherRect.left);
                    expect(rect.right).to.be.lessThan(motherRect.right);
                });
            });
        });
        
        // 4. Using screenshot for visual regression testing
        // Side navbar components are checking
        screenshot_obj.screenshot(7);

        logout_obj.logout_process();
    })
})