/// <reference types="cypress" />

import { login_obj, http_mock_obj, pt_co_obj, http_mock_obj1 } from "./login_pod.js";

describe(`Rough working`, function() {

        // Using request() method: This request() simple works for requesting and get the response whcih response data later assert with frontend data
    // it(`TC_CO_Smoke_10_Verify that Dashborad page "Total Devices Registered" information is showing correctly.`, function() {
    //     pt_co_obj.login_process();
    //     cy.wait(2000);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(0).invoke(`text`).then((device_register_text) => {
    //         cy.log(`Total Device Registered text: ${device_register_text}`);
    //         const cleanedText = device_register_text.trim(`,`).replace(/,/g, ''); // Remove commas and trim whitespaces
    //         const total_device_count = parseInt(cleanedText);
    //         cy.log(`Total Device Registered: ${total_device_count}`);
    //         cy.wait(10000);
    //         cy.request({
    //             method: 'GET',
    //             url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/dashboard-device-info',
    //             headers: {
    //                 'accept': 'application/json, text/plain, */*',
    //                 'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
    //                 'auth0-authorization': Cypress.env(`pt_co_auth0_authorization`),
    //                 'console-authorization': Cypress.env(`pt_co_console_authorization`),
    //             }
    //         }).then((response) => {
    //             // Validate response status
    //             expect(response.status).to.eq(200);
            
    //             // Log response for debugging
    //             cy.log('Response:', response.body.details);
    //             cy.log('totalDeviceCount:', response.body.details.totalDeviceCount);
    //             expect(total_device_count).to.eq(response.body.details.totalDeviceCount);
    //             // Additional Chai assertions
    //             expect(response.body.details).to.have.property('totalDeviceCount');
    //             expect(response.body.details.totalDeviceCount).to.be.a('number');
    //         });
            
    //     });
    // });
    
    /*

    it(`Record count from front-end and assert with the count from back-end API response`, function() {
        http_mock_obj.visit_url();
        http_mock_obj.valid_username();
        http_mock_obj.valid_password();
        cy.get(`button[type='submit']`).click();
        cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
            // Use cy.wrap() properly to check if the response contains the status code
            cy.wrap(response.status.toString()).should('eq', '200');
        });
        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);
        // Assertion

        cy.intercept(`GET`, 
            `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId=`).as(`backendResponse`);

        cy.contains(`Device Manager`).click();
        cy.contains(`Devices`).click();

        cy.wait(10000).then(() => {
            cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then(($elements) => {
                // Store the total count of elements of device list
                const total_count = $elements.length;
    
                // Log the total count of elements
                cy.log(`Total Count of records: ${total_count}`);
    
                // Validate Display count matches
                cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-3j1nxz']`)
                    .invoke(`text`)
                    .then((count) => {
                        const display_count = parseInt(count);
                        cy.log(`Total Display count: ${display_count}`);
                        expect(total_count).to.equal(display_count);
                        cy.wait(`@backendResponse`, { timeout: 30000 }).then((interception) => {
                            expect(display_count).to.eq(interception.response.body.details.totalDeviceCountPerPage);
                        })
                    });
               // cy.wait(`@backendResponse`, { timeout: 30000 }).then((interception) => {
               //     expect(total_count).to.eq(interception.response.body.details.totalDeviceCountPerPage);
               // })
            });
        })

    });
*/
    
    it(`response information checking`, function() {
       // Set up the intercept before navigating or clicking
        cy.intercept('GET', '**/api/private/device-list*').as('deviceListAPI');

        // Perform login actions
        login_obj.login_process();

        // Navigate to the desired page
        cy.contains(`Device Manager`).click();
        cy.contains(`Devices`).click(); // This triggers the request

        // Wait for the API request and validate the response
        cy.wait('@deviceListAPI').then((interception) => {
            cy.log('Response data: ' + JSON.stringify(interception.response.body));
            expect(interception.response.statusCode).to.eq(200);
            expect(interception.response.body.message).to.eq(`SUCCESSFULLY_FETCHED`);
            expect(interception.response.body.details.totalDeviceCount).to.eq(143190);
            expect(interception.response.body.details.devices.length).to.eq(100); // Total devices per page
            const devices = interception.response.body.details.devices;
            devices.forEach(device => {
                expect(device).to.have.all.keys('imei',
                                                'deviceModel',
                                                'deviceName',
                                                'lastUsed',
                                                'modeName',
                                                'modeStatus',
                                                'statusColor',
                                                'groupName',
                                                'simExpDate',
                                                'suspensionFlag',
                                                'suspensionDate');
            })
    });
});

/*
    it(`response information checking alternative way`, function() {
        // Set up the intercept before making any requests
        cy.intercept({
            method: 'GET',
            url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId='
        }).as('deviceListAPI');

        http_mock_obj.visit_url(); // This ia working
        http_mock_obj.valid_username(); // This ia working
        http_mock_obj.valid_password(); // This ia working
        cy.get(`button[type='submit']`).click(); // This ia working

        cy.contains(`Device Manager`).click(); // This ia working
        cy.contains(`Devices`).click(); // This ia working
        // Wait for the API response and log details
        cy.wait('@deviceListAPI').then((interception) => {
            const responseStatus = interception.response.statusCode;
            const responseData = interception.response.body;

            cy.log('Response status: ' + responseStatus);
            cy.log('Response data: ' + JSON.stringify(responseData));
        });
    })

    */
   // using of intercept() method
    it(`TC_CO_Smoke_10_Verify that Dashborad page "Total Devices Registered" information is showing correctly.`, function() {
            cy.intercept(`GET`, `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/dashboard-device-info`).as(`output`);
            login_obj.login_process();
            cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
                // Use cy.wrap() properly to check if the response contains the status code
                cy.wrap(response.status.toString()).should('eq', '200');
            });
            cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
            cy.get(`html`).should(`have.attr`, `lang`, `en`);
            // Assertion
            cy.get(`div[class='stats-col-inner-row MuiBox-root css-gg4vpm']`).then(($element) => {
                cy.wrap($element.text()).should(`contain`, `Total Devices Registered`);
            });
            cy.wait(10000);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(0).invoke(`text`).then((device_register_text) => {
                cy.log(`Total Device Registered text: ${device_register_text}`);
                const cleanedText = device_register_text.trim(`,`).replace(/,/g, ''); // Remove commas and trim whitespaces
                const total_device_count = parseInt(cleanedText);
                cy.log(`Total Device Registered: ${total_device_count}`);

                cy.wait(`@output`).then((intercepttion) => {
                    const statusCode = intercepttion.response.statusCode;
                    const message = intercepttion.response.body.message;
                    const totalDeviceCount = intercepttion.response.body.details.totalDeviceCount;

                    cy.log(`API Response - Status Code: ${statusCode}`);
                    cy.log(`API Response - Message: ${message}`);
                    cy.log(`API Response - Total Device Count: ${totalDeviceCount}`);

                    expect(statusCode).to.eq(200);
                    expect(message).to.eq(`SUCCESSFULLY_FETCHED`);
                    expect(totalDeviceCount).to.eq(143190);
                    expect(total_device_count).to.eq(totalDeviceCount);
                })
            });
        });
    // Using intercept() method: while the API is called and predefined intecept method returns the reponse information
    it(`TC_CO_Smoke_56_Verify that Total Devices number is showing correct in Device List page`, function() {
        cy.intercept({
            method: 'GET',
            url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId='
        }).as(`response`);
        cy.intercept({
            method: 'GET',
            url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId='
        }).as(`response2`);
        login_obj.login_process();
        cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
            // Use cy.wrap() properly to check if the response contains the status code
            cy.wrap(response.status.toString()).should('eq', '200');
        });
        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);
        // Assertion
        cy.contains(`Device Manager`).click();
        cy.contains(`Devices`).click();

        cy.wait(10000).then(() => {
            cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then(($elements) => {
                // Store the total count of elements of device list
                const total_count = $elements.length;
    
                // Log the total count of elements
                cy.log(`Total Count of records: ${total_count}`);
    
                // Validate Display count matches
                cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-3j1nxz']`).invoke(`text`).then((count) => {
                    const display_count = parseInt(count);
                    cy.log(`Total Display count: ${display_count}`);
                    expect(total_count).to.equal(display_count);
                    cy.wait(`@response1`, { timeout: 30000 }).then((interception) => {
                        expect(display_count).to.eq(interception.response.body.details.totalDeviceCountPerPage);
                    })
                });

                // Validate deivce list
                cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).invoke(`text`).then((element) => {
                    const deviceCount = parseInt(element.replace(/\D/g, ''));
                    cy.log(`Device Count: ${deviceCount}`);
                    cy.wait(`@response2`, { timeout: 30000 }).then((interception) => {
                        expect(deviceCount).to.eq(interception.response.body.details.totalDeviceCount);
                    })
                })
               // cy.wait(`@backendResponse`, { timeout: 30000 }).then((interception) => {
               //     expect(total_count).to.eq(interception.response.body.details.totalDeviceCountPerPage);
               // })
            });
        })

    });        
})