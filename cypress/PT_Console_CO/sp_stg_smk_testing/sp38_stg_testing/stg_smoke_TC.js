// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./stg_pod.js";

describe(`STG Testing of SP38, smoke_sanity TC CO BO v13 STG (https://docs.google.com/spreadsheets/d/1eZilU2lXP8LBT-B7uc9Bbt4bZ6vnYDYr0gMgzO6aKck/edit?gid=561936550#gid=561936550)`, function() {

    it(`TC_CO_Smoke_1_Verify that user can login successfully with valid credential.`, function() {
        cy.intercept('POST', 'https://console.stg.pocketalk.com/iotconsoleapi-co/api/authenticate').as('loginRequest');
        pt_co_obj.login_process();
        cy.wait('@loginRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            expect(interception.response.body.message).to.eq('LOGIN_SUCCESS');
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_2_Verify that user can not login with invalid credential.`, function() {
        pt_co_obj.invalid_login_process();
        cy.get(`span[id='error-element-password']`).should(`contain.text`, `Email address or password is wrong`);
    });

    it(`TC_CO_Smoke_8_Verify that Dashboard page "Period Selection Master" tab is showing correctly on top of the Dashboard`, function() {
        cy.intercept('POST', 'https://console.stg.pocketalk.com/iotconsoleapi-co/api/authenticate').as('loginRequest');
        pt_co_obj.login_process();
        cy.wait('@loginRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            expect(interception.response.body.message).to.eq('LOGIN_SUCCESS');
        });
        const period_selection_items = [`All`, `This Week`, `Previous Week`, `This Month`, `Previous Month`, `This Year`, `Previous Year`];
        period_selection_items.forEach((item, idx) => {
            cy.get(`div[class='jss29 MuiBox-root css-0'] p`).eq(idx).then((name) => {
                expect(name.text(), `Assertion of period selection items`).to.eq(item);
            })
        }) 
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_9_Verify that Dashboard page "Total Devices Registered" information is showing correctly.`, function() {
        cy.intercept('GET','https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-device-info').as('getDeviceCount');
        pt_co_obj.login_process();
        cy.wait('@getDeviceCount').then((interception) => {
            const responseBody = interception.response.body;
            const deviceInfo_api = responseBody.details.totalDeviceCount;
            cy.styledLog(`⛔ Intercept value ${deviceInfo_api}`);
            cy.wait(1000);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(0).then((deviceInfo_web) => {
            const deviceInfoText = deviceInfo_web.text();
            const deviceInfoValue = deviceInfoText.replace(/,/g, '');
            cy.log(`⛔ Trim value ${deviceInfoValue}`);
            expect(parseInt(deviceInfoValue)).to.equal(deviceInfo_api);
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_10_Verify that Dashboard page "Total Translation" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process_success_msg();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`).as(`getTotalTranslationInfo`);
        cy.contains('All').click();
        cy.wait(5000);
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(`⛔ API result: ${totalTranslation_api}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`⛔ Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_46_Verify that Dashboard page "Wi-Fi Settings" setting is showing correctly.`, function() {

        // ALL SET
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`⛔ [${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`⛔ Group_count: ${group_count}`);
            for(let i = 0; i < group_count; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button

                cy.get("p[class='MuiTypography-root MuiTypography-body1 css-po0ch']").then((element) => {
                    if (element.text().includes('No Wi-Fi Settings Available')) {
                        cy.contains(`Add Wi-Fi`).click(); // Click on Add Wi-Fi button
                        cy.get(`input[class='MuiInputBase-input css-mnn31']`).type('testnetwork');
                        cy.get("input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']").eq(2).type('abc123456');
                        cy.get(`div[class='react-select__control css-1ff06q0-control']`).eq(3).then((drop_down) => {
                            if (drop_down.text() === `None`) {
                                cy.get(`div[class='react-select__control css-1ff06q0-control']`).eq(3).click();
                                cy.wait(1500);
                                // Wait for dropdown menu to appear and select a hidden item (e.g., WEP)
                                cy.get('div#react-select-6-listbox.react-select__menu.css-4y952t-menu').should('be.visible').contains('WPA/WPA2 PSK').click();
                            }
                        }); 
                        // Optionally, click Save if needed:
                        cy.get('.css-160dx1k').click(); // Save button
                    } else {
                        cy.contains('Cancel').click();
                    }
                });
             }
        });
        cy.wait(3000);
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(2).scrollIntoView().should(`contain`, `All Set`); // Scroll and check Feature Limit is All Set
        pt_co_obj.logout_process();

        // NOT SET
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`[${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`⛔ Group_count: ${group_count}`);
            for(let i = 0; i < group_count; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button
                cy.get(`svg[id='delete']`).click(); // Delete Wi-Fi settings
                cy.wait(1500);
                cy.get('.jss164').click(); // Confirm delete
                cy.wait(1500);
                cy.get('.css-160dx1k').click(); // Save changes
             }
        });
        cy.wait(3000);
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(2).scrollIntoView().should(`contain`, `Not Set`); // Scroll and check Feature Limit is Not Set
        pt_co_obj.logout_process();

        // PARTIALLY SET
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`⛔ [${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`Group_count: ${group_count}`);
            for(let i = 0; i < group_count-1; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button

                cy.contains(`Add Wi-Fi`).click(); // Click on Add Wi-Fi button
                cy.get(`input[class='MuiInputBase-input css-mnn31']`).type('testnetwork');
                cy.get("input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']").eq(2).type('abc123456');
                cy.get(`div[class='react-select__control css-1ff06q0-control']`).eq(3).then((drop_down) => {
                    if (drop_down.text() === `None`) {
                        cy.get(`div[class='react-select__control css-1ff06q0-control']`).eq(3).click();
                        cy.wait(1500);
                        // Wait for dropdown menu to appear and select a hidden item (e.g., WEP)
                        cy.get('div#react-select-6-listbox.react-select__menu.css-4y952t-menu').should('be.visible').contains('WPA/WPA2 PSK').click();
                        }
                    }); 
                    // Optionally, click Save if needed:
                cy.get('.css-160dx1k').click(); // Save button
             }
        });
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(2).scrollIntoView().should(`contain`, `Partially Set`); // Scroll and check Feature Limit is Partially Set
        
        //Repeat the process to delete Wi-Fi settings
        cy.wait(3000);
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`⛔ [${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`⛔ Group_count: ${group_count}`);
            for(let i = 0; i < group_count-1; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button
                cy.get(`svg[id='delete']`).click(); // Delete Wi-Fi settings
                cy.wait(1500);
                cy.get('.jss164').click(); // Confirm delete
                cy.wait(1500);
                cy.get('.css-160dx1k').click(); // Save changes
             }
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_47_Verify that Dashboard page "Feature Limit" setting is showing correctly.`, function() {

        // ALL SET
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`⛔ [${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`⛔ Group_count: ${group_count}`);
            for(let i = 0; i < group_count; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                // cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).then((group_name) => {
                //     cy.log(`Group Name: ${group_name.text()} -->`)
                // }) // Invoke the group name, not mandatory step
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button
                cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).then((feature_limit) => {
                    cy.log(`⛔ feature limit: ${feature_limit.text()}`);
                    if(feature_limit.text() === `Business Mode` || feature_limit.text() === `Business Mode With Camera` ) {
                       cy.contains(`Cancel`).click(); // click cancel button
                    } else {
                        cy.log(`⛔ feature limit: ${feature_limit.text()}`);
                        cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).click();
                        cy.wait(2000);
                        cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`Business Mode With Camera`).click();
                        cy.log(`⛔ Feature Limit: ${feature_limit.text()}`);
                        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
                    }
                });
             }
        });
        cy.wait(3000);
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button

        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(1).scrollIntoView().should(`contain`, `All Set`); // Scroll and check Feature Limit is All Set
        pt_co_obj.logout_process();

        // Partially Set
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`⛔ [${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`Group_count: ${group_count}`);
            for(let i = 0; i < group_count - 1; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button
                cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).then((feature_limit) => {
                    cy.log(`⛔ feature limit: ${feature_limit.text()}`);
                    if(feature_limit.text() === `Business Mode` || feature_limit.text() === `Business Mode With Camera` ) {
                        cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).click();
                        cy.wait(2000);
                        cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`None`).click();
                        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
                    } else {
                        cy.contains(`Cancel`).click(); // click cancel button
                    }
                });
             }
        });
        cy.wait(3000);
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(1).scrollIntoView().should(`contain`, `Partially Set`); // Scroll and check Feature Limit is Partially Set
        pt_co_obj.logout_process();

        // Not Set
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`[${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`Group_count: ${group_count}`);
            for(let i = 0; i < group_count; i ++) {
                cy.visit(`https://console.stg.pocketalk.com/dashboard`);
                cy.wait(3000);
                cy.contains('Device Manager').click(); // Click Device Manager
                cy.contains('Groups').click(); // Click Groups
                cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click group name according to the count
                cy.contains(`Remote Settings`).click(); // click on Remote Setting button
                cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).then((feature_limit) => {
                    cy.log(`feature limit: ${feature_limit.text()}`);
                    if(feature_limit.text() === `Business Mode` || feature_limit.text() === `Business Mode With Camera` ) {
                        cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).click();
                        cy.wait(2000);
                        cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`None`).click();
                        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
                    } else {
                        cy.contains(`Cancel`).click(); // click cancel button
                    }
                });
             }
        });
        cy.wait(3000);
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(1).scrollIntoView().should(`contain`, `Not Set`); // Scroll and check Feature Limit is Not Set
        pt_co_obj.logout_process();
    });

});