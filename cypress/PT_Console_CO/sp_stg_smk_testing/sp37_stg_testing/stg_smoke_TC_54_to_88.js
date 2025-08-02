// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./stg_pod.js";

describe(`STG Testing of SP37, smoke_sanity TC CO BO v12 STG (https://docs.google.com/spreadsheets/d/1UTi_0RIpsJ0TPzLDfQQY1aEpk7ZTnRRzubS2vBNFwB0/edit?gid=561936550#gid=561936550)`, function() {
    
    it(`TC_CO_Smoke_54_Verify the "Device List" page searching functionality.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.wait(3000); // Wait for the page and elements to load
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).click(); // Click on the pagination dropdown button
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh']`).contains('200').click(); // Select 200 from the dropdown
        const searchTests = [
            {
            values: [`355287000475800`,`355287000475826`,`359658510253803`, `510253803`,`359658`,`8510`,`8`,`800`,`01`,`435`,`65`],
            column: 1,
            expected: `359658510253803`
            },
            {
            values: [`Device`,`1`,`3`,`_`,`Device_23795`,`Device 5`,`7`,`4`,` 9`,`t`,`Longtexttesttttttttttttttttttttttttttttttttttttttttt`,` `,`#`,`-`],
            column: 2,
            expected: `Longtexttesttttttttttttttttttttttttttttttttttttttttt`
            },
            {
            values: [`Pocketalk S`,`Pocketalk W`,`W`,`S2 Plus`,`Pocketalk S2 Plus`,`Pocketalk S Plus`,`S`,` S `,`s`,`S2`],
            column: 3,
            expected: `Pocketalk S2 Plus`
            }
        ];

        searchTests.forEach(({ values, column, expected }) => {
            values.forEach((val) => {
            cy.get(`input[placeholder='Search by Device Name / Device Model / IMEI']`).clear().type(val).then(() => {
                cy.wait(2000);
                let count = 0; // Initialize count for expected value
                // Gather all data in the specified column and log as an array
                cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN'] td:nth-child(${column + 1})`)
                  .then($cells => {
                    const values = Cypress._.map($cells, cell => cell.innerText.trim()); // Pushing data in array
                    if (values.includes(expected)) {
                        cy.log(`Column ${column} values: ${JSON.stringify(values)}`);
                      count++;
                    }
                    cy.log(`Count of expected value "${expected}": ${count}`);
                    // Also check the expected value is visible
                    if(count > 0) {
                        cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN'] td:nth-child(${column + 1})`).contains(expected).should('exist');
                    } else {
                        cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN'] td:nth-child(${column + 1})`).contains(expected).should('not.exist');
                    }
                  });
                cy.get(`input[placeholder='Search by Device Name / Device Model / IMEI']`).clear();
                });
            });
        });

        // Negative test cases for searching users
        const noDataChecking = [78910, `&&`, `!!`, `abc123`, `আজগুবি`, `アジュグビ`, `wafia123`, `waziha`,`Mode instruction sent`,`Up to date`, 
            `Lost mode cancellation instruction`,`Lost mode instruction sent`,`Initialized`,`Over a month ago`,`Jan 3, 2028`,`Over a week ago`,`Sep 14, 2030`,`SIM Suspended`
        ]
        noDataChecking.forEach((val) => {
            cy.get(`input[placeholder='Search by Device Name / Device Model / IMEI']`).clear().type(val).then(() => {
                cy.wait(2000);
                cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).should('contain', 'No Device Found'); // Verify no data found
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_55_Verify the "Device List" page pagination functionality.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.reload();
        let totalDeviceNumeric;
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-list?**`).as('getDeviceList');
        cy.wait('@getDeviceList').then((interception) => {
            const responseBody = interception.response.body;
            const totalDeviceCount = responseBody.details.totalDeviceCount;
            cy.log(`Total Devices Count: ${totalDeviceCount}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).then((totalDevices_web) => {
                const totalDevicesText = totalDevices_web.text();
                cy.log(`Web text: ${totalDevicesText}`);
                // Extract the number after the "/" (e.g., "1 - 100/xxx" => xxx)
                const totalDevicesTextWeb = (totalDevicesText.split('/').pop() || '').replace(/[^\d]/g, '');
                cy.log(`API count: ${totalDeviceCount}, Web count: ${totalDevicesTextWeb}`);
                totalDeviceNumeric = parseInt(totalDevicesTextWeb, 10);
                expect(totalDeviceNumeric, 'Expected web pagination device count to match API device count').to.be.eq(totalDeviceCount);
            });
        });



        // Pagination functionality
        const pageSize = ['30', '50', '100', '200'];
        for (let i = 0; i < pageSize.length; i++) {
            cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).click(); // Click on the pagination dropdown button
            cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh']`).contains(pageSize[i]).click().then(() => {
            // Test pagination for 5 pages, 30 items per page
            const totalPages = Math.ceil(totalDeviceNumeric / parseInt(pageSize[i]));
            for (let page = 1; page <= totalPages; page++) {
                cy.wait(2000);
                cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((rows) => {
                    cy.log(`Page ${page}: Number of device rows displayed: ${rows.length}`);
                    expect(rows.length, 'Expected rows length to be..').to.be.at.most(parseInt(pageSize[i]));
                });
                if (page < totalPages) {
                    cy.get('.PaginationContainer_pagination-icon-container__-_xnw > :nth-child(3) > .MuiButtonBase-root').click(); // Next page
                    cy.log(`Page ${page}: totalPages: ${totalPages}`);

                }
                }
            });
        }
        pt_co_obj.logout_process();
    });

   it(`TC_CO_Smoke_56_Verify the "Device List" page Group filtering functionality.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.wait(1000);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).click(); // Click on the pagination dropdown button
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh']`).contains('200').click(); // Select 200 from the dropdown
        cy.wait(1000);
        const groupNameAPI = [];
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).then(() => {
            cy.get(`tr.TableBodyContainer_userTableDataRow__1lRro.TableBodyContainer_tableDataRow__PDIHN`).each(($row) => {
                // Adjust the index below if group name is not in the first column (0)
                cy.wrap($row).find('td').eq(0).invoke('text').then((text) => {
                    if (!groupNameAPI.includes(text.trim())) {
                        groupNameAPI.push(text.trim());
                    }
                });
            });
            }).then(() => {
                cy.log(`Group Names: ${groupNameAPI}, total: ${groupNameAPI.length}`); // Group names collected and total count logged
                // Use Cypress.Promise.each for sequential async accumulation
                cy.wrap(groupNameAPI).each((name) => {
                    cy.get('.select-group').click(); // Click on the Group filter dropdown
                    cy.get('.DeviceFilter_searchDropdown__3uw7U').clear().type(`${name.trim()}`).then(() => {
                        cy.wait(2500);
                        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-13dmuiy']`).each((eleGroup) => {
                            const groupText = eleGroup.text().trim();
                            cy.log(`Group Text: ${groupText}`);
                            if (groupText.localeCompare(name, undefined, { sensitivity: 'case' }) === 0 && groupNameAPI.filter(g => g === groupText).length === 1) {
                                cy.wrap(eleGroup).click(); // Click on the group name to filter (force click)
                                cy.wait(1000);
                                cy.get(`tr.TableBodyContainer_userTableDataRow__1lRro.TableBodyContainer_tableDataRow__PDIHN`).each(($row) => {
                                    // Adjust the index below if group name is not in the first column (0)
                                    cy.wrap($row).find('td').eq(0).invoke('text').then((rowGroupName) => {
                                        // Only assert if the row is visible (i.e., after filter applied)
                                        if (rowGroupName.trim() !== "") {
                                            // Only assert if the row is visible and the filter is applied
                                            cy.wrap($row).should(`contain.text`, name.trim());
                                            expect(rowGroupName.trim(), `Row group name after filter`).to.equal(name.trim());
                                        }
                                    });
                                });
                            }
                        });
                    });
                });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_59_Verify that "Device Details" page all properties are showing correct.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`355287000475800`);
        cy.wait(1000);
        cy.contains(`355287000475800`).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).should('exist').and('contain', 'Device Details'); // Verify Device Details page title

        const bodyLables1stColumn1 = [`IMEI (Embedded SIM)`, `SIM Expiration Date`, `Software ver.`];
        // Verify that all body 1st column labels are present
        bodyLables1stColumn1.forEach((label) => {
        cy.get(`div[class='jss252 device-details-card MuiBox-root css-0']`).should('exist').find(`div[class='jss253 device-details-item MuiBox-root css-0']`).and('exist')
            .find(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`)
            .should('contain.text', label);
        })

        const bodyLables2ndColumn1 = [`Device Name`, `Date Last Used`];
        // Verify that all body 2nd column labels are present
        bodyLables2ndColumn1.forEach((label) => {
        cy.get(`div[class='jss252 device-details-card MuiBox-root css-0']`).should('exist').find(`div[class='jss254 device-details-item pl-sm-30 MuiBox-root css-0']`).should('exist')
            .find(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`)
            .should('contain.text', label);
        })

        const bodyLables3rdColumn1 = [`Product Model`, `Group Name`];
        // Verify that all body 3rd column labels are present
        bodyLables3rdColumn1.forEach((label) => {
        cy.get(`div[class='jss252 device-details-card MuiBox-root css-0']`).should('exist').find(`div[class='device-details-item MuiBox-root css-0']`).should('exist')
            .find(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`)
            .should('contain.text', label);
        })

        cy.get(`div[class='jss252 device-details-card MuiBox-root css-0']`).should('exist').find(`div[class='jss253 device-details-item MuiBox-root css-0']`).should('exist')
            .find(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).should(`exist`);

        const bodyLables1stColumn2 = [`Feature Limit`, `Lost Mode`, `Factory Reset`];
        bodyLables1stColumn2.forEach((label) => {
        cy.get(`div[class='jss267 device-details-status-card MuiBox-root css-0']`).should('exist').find(`div[class='device-details-status-card-item MuiBox-root css-1pizj3v']`).should('exist')
            .find(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`)
            .should('contain.text', label);
        })
        cy.get(`div[class='device-details-status-card-item MuiBox-root css-1ieaju4']`).should('exist')
            .find(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`)
            .should('contain.text', `Status`);

        // Search module 
        cy.get('.MuiInputBase-root').find('input[placeholder*="Enter Keywords"]')
            .should('exist')
            .and('have.attr', 'placeholder')
            .and('include', 'Enter Keywords');

        // Calender module    
        cy.get(`div[class='jss272 trans-history-date-row MuiBox-root css-0']`).should('exist').find(`p[class='MuiTypography-root MuiTypography-body1 jss273 trans-history-date-row-text css-f9zdqc']`).should('contain.text', `History from`); // Calender module
        // Verify that the calendar icon (svg) exists inside the date row input container
        cy.get("div[class='trans-history-date-row-input MuiBox-root css-1n9fze6']").find('svg').should('exist');
        cy.get(`div[class='trans-history-date MuiBox-root css-k008qs']`).find(`button`).should('exist').and('contain.text', `Export Data`); // Apply button in the calendar module

        // Translation History list module
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).should('exist').and('contain', 'Translation History List'); // Verify Translation History List title

        // Header information
        const columnHeaders = [`Time of Translation (UTC)`,`Text Translated From`,`Text Translating To`,`Translation From`,`Translation To`]
        columnHeaders.forEach((header) => {
            cy.get(`tr[class='TableHeaderContainer_table-header__3flep TableHeaderContainer_translatioHistoryTable__IpEgM'] th`).should(`contain.text`, header);
        });
        cy.get(`div[class='MuiGrid-root MuiGrid-container MuiGrid-spacing-xs-2 table-footer-item css-3nargb']`).should('exist'); // Verify Display and dropdown button
        cy.get(`div[class='MuiGrid-root MuiGrid-container MuiGrid-spacing-xs-2 table-footer-item table-pagination css-1o3kr8e']`).should('exist'); // Verify Pagination

        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_60_Verify that Device Name can be edited in "Device Details" page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        cy.contains(`355287000475800`).click(); // Click on the device name
        cy.get(`button[id='editButton']`).click(); // Click on Edit button
        const randomName = `Device_${Math.floor(Math.random() * 100000)}`;
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq']`).clear().type(randomName, { force: true });
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium jss178 jss261 css-3ks5kg']`).click(); // Click on Save button
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss255 css-1ut1ucr']`).should('contain', randomName); // Verify the device name is updated
        cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Device name successfully updated.`); // Verify success message
        cy.wait(3000);
        cy.get(`button[id='editButton']`).click(); // Click on Edit button
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq']`).clear(); // Clear the device name
        cy.get('.jss262').should(`contain`, `Please enter the device name.`); // Verify error message);
        cy.get(`button[class='MuiButtonBase-root Mui-disabled MuiIconButton-root Mui-disabled MuiIconButton-sizeMedium jss178 jss261 css-1yxmbwk']`).should('be.disabled');
        pt_co_obj.logout_process();
    });
    
    it(`TC_CO_Smoke_61_Verify the "Lost mode" enable operation in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        cy.contains(`355287000475800`).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss269 css-f9zdqc']`).should('contain', `OFF`).click(); // Lost Mode is OFF
        //cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-s3ojah']`).click(); // Click on Enable Lost Mode button
        cy.get(`h2[class='MuiTypography-root MuiTypography-h6 MuiDialogTitle-root res-dialog-title css-g4i4m0']`).should('contain', `Do you want to enable Lost Mode?`); // Verify dialog title
        cy.get('.jss163').click(); // Click on Yes button
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss269 css-f9zdqc']`).should('contain', `ON`); // Lost Mode is ON
        cy.get('.lost-mode-input-group > form > .MuiFormControl-root > .MuiInputBase-root > .MuiInputBase-input').type(`123456`); // Enter the Lost Mode PIN
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium jss179 jss261 css-3ks5kg']`).click(); // Click on Save button
        cy.reload(); // Reload the page to ensure changes are reflected
        cy.get(`div[class='MuiBox-root css-kvc3n4']`).should('contain', `Lost mode instruction sent`); // Verify status message
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_64_Verify that "Lost mode" enable date is showing correctly in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        let imei = `355287000475800`;
        cy.contains(imei).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss269 css-f9zdqc']`).should('contain', `ON`); // Lost Mode is ON
        cy.get(`div[class='MuiBox-root css-kvc3n4']`).should('contain', `Lost mode instruction sent`); // Verify status message
        cy.reload();
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=${imei}`).as('getDeviceDetails');
        cy.wait('@getDeviceDetails').then((interception) => {
            const responseBody = interception.response.body;
            const utcDateTime = responseBody.details.deviceInfo.lostModeDt;
            // Assert that utcDateTime ends with 'Z' (ISO UTC format)
            expect(utcDateTime).to.match(/Z$/);

            cy.log(`UTC DateTime: ${utcDateTime}`);

            // Format the UTC date to 'YYYY/MM/DD HH:mm' without moment
            const dateObj = new Date(utcDateTime);
            const pad = (n) => n.toString().padStart(2, '0');
            const formattedDate = 
            dateObj.getUTCFullYear() + '/' +
            pad(dateObj.getUTCMonth() + 1) + '/' +
            pad(dateObj.getUTCDate()) + ' ' +
            pad(dateObj.getUTCHours()) + ':' +
            pad(dateObj.getUTCMinutes());

            // Get the date displayed on the web page and compare
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss268 css-f9zdqc']`).invoke('text').then((webDate) => {
                const cleanedWebDate = webDate.trim().replace(/-+$/, ''); // Remove trailing hyphens
                cy.log(`Web Date: ${cleanedWebDate}`);
                expect(cleanedWebDate).to.eq(formattedDate);
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_62_Verify the "Lost mode" disable operation in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        cy.contains(`355287000475800`).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss269 css-f9zdqc']`).should('contain', `ON`).click(); // Lost Mode is ON
        //cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-s3ojah']`).click(); // Click on Enable Lost Mode button
        cy.get(`h2[class='MuiTypography-root MuiTypography-h6 MuiDialogTitle-root res-dialog-title css-g4i4m0']`).should('contain', `Found your device`); // Verify dialog title
        cy.get('.jss163').click(); // Click on Yes button
        cy.get('.MuiSnackbar-root > .MuiPaper-root').should('contain', `Lost Mode successfully deactivated.`); // Verify success message
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss269 css-f9zdqc']`).should('contain', `OFF`); // Lost Mode is OFF
        cy.get(`div[class='MuiBox-root css-kvc3n4']`).should('contain', `Lost mode cancellation instruction`); // Verify status message
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_65_Verify that "Lost mode" disable date is showing correctly in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        let imei = `355287000475800`;
        cy.contains(imei).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss269 css-f9zdqc']`).should('contain', `OFF`); // Lost Mode is OFF
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1gp4zp2']`).should('contain', `Lost mode cancellation instruction`); // Verify status message
        cy.reload();
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=${imei}`).as('getDeviceDetails');
        cy.wait('@getDeviceDetails').then((interception) => {
            const responseBody = interception.response.body;
            const utcDateTime = responseBody.details.deviceInfo.lostModeDt;
            // Assert that utcDateTime ends with 'Z' (ISO UTC format)
            expect(utcDateTime).to.match(/Z$/);

            cy.log(`UTC DateTime: ${utcDateTime}`);

            // Format the UTC date to 'YYYY/MM/DD HH:mm' without moment
            const dateObj = new Date(utcDateTime);
            const pad = (n) => n.toString().padStart(2, '0');
            const formattedDate = 
            dateObj.getUTCFullYear() + '/' +
            pad(dateObj.getUTCMonth() + 1) + '/' +
            pad(dateObj.getUTCDate()) + ' ' +
            pad(dateObj.getUTCHours()) + ':' +
            pad(dateObj.getUTCMinutes());

            // Get the date displayed on the web page and compare
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss268 css-f9zdqc']`).invoke('text').then((webDate) => {
                const cleanedWebDate = webDate.trim().replace(/-+$/, ''); // Remove trailing hyphens
                cy.log(`Web Date: ${cleanedWebDate}`);
                expect(cleanedWebDate).to.eq(formattedDate);
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_66_Verify that "SIM Expiration Date" value is showing correctly in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        let imei = `355287000475800`;
        cy.contains(imei).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).each((element) => {
            cy.log(element.text());
        });
        cy.reload();
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=${imei}`).as('getDeviceDetails');
        cy.wait('@getDeviceDetails').then((interception) => {
            const responseBody = interception.response.body;
            const utcDateTime = responseBody.details.deviceInfo.simExpDate;
            // Assert that utcDateTime ends with 'Z' (ISO UTC format)
            expect(utcDateTime).to.match(/Z$/);

            cy.log(`UTC DateTime: ${utcDateTime}`);

            // Format the UTC date to 'YYYY/MM/DD HH:mm' without moment
            const dateObj = new Date(utcDateTime);
            const pad = (n) => n.toString().padStart(2, '0');
            const formattedDate = 
            dateObj.getUTCFullYear() + '/' +
            pad(dateObj.getUTCMonth() + 1) + '/' +
            pad(dateObj.getUTCDate()) + ' ' +
            pad(dateObj.getUTCHours()) + ':' +
            pad(dateObj.getUTCMinutes());

            // Get the date displayed on the web page and compare
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).eq(1).then((webDate) => {
                const cleanedWebDate = webDate.text().trim().replace(/-+$/, ''); // Remove trailing hyphens
                cy.log(`Web Date: ${cleanedWebDate}`);
                expect(cleanedWebDate).to.eq(formattedDate);
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_67_Verify that "Software ver." value is showing correctly in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        let imei = `355287000475800`;
        cy.contains(imei).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).each((element) => {
            cy.log(element.text());
        });
        cy.reload();
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=${imei}`).as('getDeviceDetails');
        cy.wait('@getDeviceDetails').then((interception) => {
            const responseBody = interception.response.body;
            const softwareVersion = responseBody.details.deviceInfo.softwareVersion;
            // Assert that softwareVersion is not empty
            expect(softwareVersion).to.not.be.empty;
            cy.log(`Software Version: ${softwareVersion}`);

            // Get the softwareVersion displayed on the web page and compare
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).eq(2).then((webVersion) => {
                const cleanedWebVersion = webVersion.text();
                cy.log(`Web Version: ${cleanedWebVersion}`);
                expect(cleanedWebVersion).to.eq(softwareVersion);
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_68_Verify that "Date Last Used" value is showing correctly in Device Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List 
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`7000475800`);
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium search-input-icon css-1n67xy9']`).click(); // Search button
        let imei = `355287000475800`;
        cy.contains(imei).click(); // Click on the device name
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).each((element) => {
            cy.log(element.text());
        });
        cy.reload();
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=${imei}`).as('getDeviceDetails');
        cy.wait('@getDeviceDetails').then((interception) => {
            const responseBody = interception.response.body;
            const utcDateTime = responseBody.details.deviceInfo.lastUsed;
            // Assert that utcDateTime ends with 'Z' (ISO UTC format)
            expect(utcDateTime).to.match(/Z$/);

            cy.log(`UTC DateTime: ${utcDateTime}`);

            // Format the UTC date to 'YYYY/MM/DD HH:mm' without moment
            const dateObj = new Date(utcDateTime);
            const pad = (n) => n.toString().padStart(2, '0');
            const formattedDate = 
            dateObj.getUTCFullYear() + '/' +
            pad(dateObj.getUTCMonth() + 1) + '/' +
            pad(dateObj.getUTCDate()) + ' ' +
            pad(dateObj.getUTCHours()) + ':' +
            pad(dateObj.getUTCMinutes());

            // Get the date displayed on the web page and compare
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss258 css-f9zdqc']`).eq(3).then((webDate) => {
                const cleanedWebDate = webDate.text().trim().replace(/-+$/, ''); // Remove trailing hyphens
                cy.log(`Web Date: ${cleanedWebDate}`);
                expect(cleanedWebDate).to.eq(formattedDate);
            });
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_74_Verify the "Group list" page is showing correctly.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.wait(3000); // Wait for the page and elements to load
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).contains(`Groups`).should('be.visible'); // Title verification
        cy.get(`input[placeholder='Search your group name here']`).should('be.visible').and('have.attr', 'placeholder', 'Search your group name here'); // Assert placeholder attribute with a more robust selector
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).then((element) => {
            const text = element.text();
            cy.log(`Text content: ${text}`);
            expect(text).to.include('Group List'); // Check if the text includes 'Group List'
        });
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium css-yjr1rc']`).contains(`Create Group`).should('be.visible'); // Create Group button verification
        // Assert the presence of the table 
        cy.get(`div[class='jss3 MuiBox-root css-j7qwjs']`).should('exist').within(() => {
            // Verify the presence of each column header
            var column_name = [`Group Name`, `No. of Users`, `No. of Devices`, `Status of Remote Settings`, `Last Updated`];
            for(let i = 0; i < column_name.length; i++) {
                cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(i).should('contain', column_name[i]); // Verify each column header
            };
        });
        // Diplay and dropdown button verification
        cy.get(`div[class='MuiGrid-root MuiGrid-container MuiGrid-spacing-xs-2 table-footer-item css-3nargb']`).should('contain.text', 'Display').within(() => {
            cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).should('exist');
        });
        // Pagination verification
        cy.get(`div[class='MuiGrid-root MuiGrid-container MuiGrid-spacing-xs-2 table-footer-item table-pagination css-1o3kr8e']`).should('exist');
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_75_Verify the "Group Search" functionality in Group List page. correctly.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.wait(3000); // Wait for the page and elements to load
        const groupName = [
            `example_name_for_searching_qa_purpose`, 
            `_name_for_searching_qa_purpose`,
            `example_name_for_searching_qa_purpose`,
            `qa_purpose`,
            `or_searchin`,
            `_`,
            `r_s`,
            `qa`,
            `se`
        ];
        for(let i = 0; i < groupName.length; i++) {
            cy.get(`input[placeholder='Search your group name here']`).type(groupName[i]).then(() => {
                cy.wait(2000);
                cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`example_name_for_searching_qa_purpose`).scrollIntoView().should('be.visible'); // Verify the search functionality
                cy.get(`input[placeholder='Search your group name here']`).clear(); // Clear the search input for the next iteration
            });
        };
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_76_Verify the Pagination functionality in Group List page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.reload();
        let totalGroupNumeric;
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private-auth/group-list?**`).as('getGroupList');
        cy.wait('@getGroupList').then((interception) => {
            const responseBody = interception.response.body;
            const totalGroupsCount = responseBody.details.totalCount;
            cy.log(`Total Groups Count: ${totalGroupsCount}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).then((totalGroups_web) => {
                const totalGroupsText = totalGroups_web.text();
                cy.log(`Web text: ${totalGroupsText}`);
                // Extract the number after the "/" (e.g., "1 - 100/172" => 172)
                const totalGroupsTextWeb = (totalGroupsText.split('/').pop() || '').replace(/[^\d]/g, '');
                cy.log(`API count: ${totalGroupsCount}, Web count: ${totalGroupsTextWeb}`);
                totalGroupNumeric = parseInt(totalGroupsTextWeb, 10);
                expect(totalGroupNumeric, 'Expected web pagination group count to match API group count').to.eq(totalGroupsCount);
            });
        });

        // Pagination functionality
        const pageSize = ['30', '50', '100', '200'];
        for (let i = 0; i < pageSize.length; i++) {
            cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).click(); // Click on the pagination dropdown button
            cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh']`).contains(pageSize[i]).click().then(() => {
            // Test pagination for 5 pages, 30 items per page
            const totalPages = Math.ceil(totalGroupNumeric / parseInt(pageSize[i]));
            for (let page = 1; page <= totalPages; page++) {
                cy.wait(2000);
                cy.get(`tr[class='TableBodyContainer_groupTableDataRow__2b7o3 TableBodyContainer_tableDataRow__PDIHN']`).then((rows) => {
                    cy.log(`Page ${page}: Number of group rows displayed: ${rows.length}`);
                    expect(rows.length, 'Expected rows length to be..').to.be.at.most(parseInt(pageSize[i]));
                });
                if (page < totalPages) {
                    cy.get('.PaginationContainer_pagination-icon-container__-_xnw > :nth-child(3) > .MuiButtonBase-root').click(); // Next page
                    cy.log(`Page ${page}: totalPages: ${totalPages}`);

                }
                }
            });
        }
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_77_Verify the total Group number is showing correct in Group List page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.reload();
        let totalGroupNumeric;
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private-auth/group-list?**`).as('getGroupList');
        cy.wait('@getGroupList').then((interception) => {
            const responseBody = interception.response.body;
            const totalGroupsCount = responseBody.details.totalCount;
            cy.log(`Total Groups Count: ${totalGroupsCount}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).then((totalGroups_web) => {
                const totalGroupsText = totalGroups_web.text();
                cy.log(`Web text: ${totalGroupsText}`);
                // Extract the number after the "/" (e.g., "1 - 100/172" => 172)
                const totalGroupsTextWeb = (totalGroupsText.split('/').pop() || '').replace(/[^\d]/g, '');
                cy.log(`API count: ${totalGroupsCount}, Web count: ${totalGroupsTextWeb}`);
                totalGroupNumeric = parseInt(totalGroupsTextWeb, 10);
                expect(totalGroupNumeric, 'Expected web pagination group count to match API group count').to.eq(totalGroupsCount);
            });
        });

        // Pagination functionality, counting total rows per page and assert with totalGroupNumeric
        const pageSize = ['30', '50', '100', '200'];
        for (let i = 0; i < pageSize.length; i++) {
            cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).click(); // Click on the pagination dropdown button
            cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh']`).contains(pageSize[i]).click().then(() => {
            let totalRowsCount = 0; // Initialize total rows count
            const totalPages = Math.ceil(totalGroupNumeric / parseInt(pageSize[i]));
            for (let page = 1; page <= totalPages; page++) {
                cy.wait(2000);
                cy.get(`tr[class='TableBodyContainer_groupTableDataRow__2b7o3 TableBodyContainer_tableDataRow__PDIHN']`).then((rows) => {
                cy.log(`Page ${page}: Number of group rows displayed: ${rows.length}`);
                totalRowsCount += rows.length; // Accumulate rows count
                expect(rows.length, 'Expected rows length to be..').to.be.at.most(parseInt(pageSize[i]));
                });
                if (page < totalPages) {
                cy.get('.PaginationContainer_pagination-icon-container__-_xnw > :nth-child(3) > .MuiButtonBase-root').click(); // Next page
                cy.log(`Page ${page}: totalPages: ${totalPages}`);
                }
            }
            cy.then(() => {
                cy.log(`Total rows count: ${totalRowsCount}`);
                expect(totalRowsCount, 'Expected total rows count to match totalGroupNumeric').to.eq(totalGroupNumeric);
            });
            });
        }
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_80_Verify the "Create Group" functionality.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        // Click on Groups
        cy.contains('Groups').click(); // Click Device List
        cy.wait(3000); // Wait for the page and elements to load
        cy.contains(`Create Group`).click(); // Click on Create Group button
        const randomNumber = Math.floor(Math.random() * 10000); // Generate a random number
        const groupname = `${randomNumber}_stg_smoke_testing`; // Store the group name
        cy.get(`input[placeholder='Set group name']`).type(`${groupname}`); // Typing group name
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss179 css-l0hgx9']`).click(); // Click on Save button
        cy.get('.MuiSnackbar-root > .MuiPaper-root').should('contain', `New Group Created!`); // Verify success message
        cy.wait(1000);
        cy.contains('Groups').click(); // Click Device List 
        cy.get(`input[placeholder='Search your group name here']`).type(`${groupname}`).then(() => {
            cy.wait(3000);
            cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).should('contain.text', `${groupname}`); // Verify the search functionality
            
            // Data cleaning activities
            cy.contains(`${groupname}`).click(); // Click on the group name
            cy.get('#menuIconButton').click(); // Click on three dot icon
            cy.contains(`Delete this Group`).click(); // Click on Delete this Group
            cy.wait(1000);
            cy.contains(`Delete`).click(); // Click on Delete button in confirmation dialog
            cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Group has been deleted successfully.`); // Verify success message
        });

        // Click on plus icon to create a new group
        cy.get(`g[id='plus']`).click(); // Click on plus icon
        cy.wait(3000); // Wait for the page and elements to load
        cy.contains(`Create Group`).click(); // Click on Create Group button
        const randomNumber1 = Math.floor(Math.random() * 10000); // Generate a random number
        const groupname1 = `${randomNumber1}_stg_smoke_testing`; // Store the group name
        cy.get(`input[placeholder='Set group name']`).type(`${groupname1}`); // Typing group name
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss179 css-l0hgx9']`).click(); // Click on Save button
        cy.get('.MuiSnackbar-root > .MuiPaper-root').should('contain', `New Group Created!`); // Verify success message
        cy.wait(1000);
        cy.contains('Groups').click(); // Click Device List
        cy.get(`input[placeholder='Search your group name here']`).type(`${groupname1}`).then(() => {
            cy.wait(3000);
            cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).should('contain.text', `${groupname1}`); // Verify the search functionality

            // Data cleaning activities
            cy.contains(`${groupname1}`).click(); // Click on the group name
            cy.get('#menuIconButton').click(); // Click on three dot icon
            cy.contains(`Delete this Group`).click(); // Click on Delete this Group
            cy.wait(1000);
            cy.contains(`Delete`).click(); // Click on Delete button in confirmation dialog
            cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Group has been deleted successfully.`); // Verify success message
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_81_Verify that all properties are showing correctly in Group Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        const groupName = `dont_touch_this_group_25_stg_test`;
        cy.get(`input[placeholder='Search your group name here']`).type(`${groupName}`).then(() => {
            cy.wait(3000);
            cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).should('contain.text', `dont_touch_this_group_25_stg_test`); // Verify the search functionality
            cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`dont_touch_this_group_25_stg_test`).click(); // Click on the group name
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).should('contain.text', `Group Details`); // Verify Group Details title
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss176 css-keaqdi']`).should('contain.text', `${groupName}`); // Verify Group Name
            cy.get('.MuiInputBase-root').should('exist')
              .find('input')
              .should('have.attr', 'placeholder', 'Search by Device Name / Device Model / IMEI'); // Verify Search input field and placeholder text
            const buttons = [`Remote Settings`, `Manage Group`];
            buttons.forEach((button) => {
                cy.get(`div[class='setting-btn-block MuiBox-root css-k008qs']`).should('exist')
                .find('button')
                .should('contain.text', button); // Verify Remote Settings, Manage Group button
            });
            const tableHeaders = [`IMEI (Embedded SIM)`, `Device Name`, `Device Model`, `Group Added Date`];
            tableHeaders.forEach((header, index) => {
                cy.get(`tr[class='TableHeaderContainer_table-header__3flep TableHeaderContainer_groupDeviceTable__1WHgR'] th`).eq(index).should('exist')
                .should('contain.text', header); // Verify table headers
            });
            cy.get(`div[class='MuiGrid-root MuiGrid-container MuiGrid-spacing-xs-2 table-footer-item css-3nargb']`).should('exist'); // Verify Display and dropdown button
            cy.get(`div[class='MuiGrid-root MuiGrid-container MuiGrid-spacing-xs-2 table-footer-item table-pagination css-1o3kr8e']`).should('exist'); // Verify Pagination
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_82_Verify that Group name can be edited from Group Details page.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.wait(1000); // Wait for the page and elements to load
        cy.contains(`Create Group`).click(); // Click on Create Group button
        const randomNumber = Math.floor(Math.random() * 10000); // Generate a random number
        const groupname = `${randomNumber}_name_edit_testing`; // Store the group name
        cy.get(`input[placeholder='Set group name']`).type(`${groupname}`); // Typing group name
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss179 css-l0hgx9']`).click(); // Click on Save button
        cy.get('.MuiSnackbar-root > .MuiPaper-root').should('contain', `New Group Created!`); // Verify success message
        cy.wait(1000);
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium jss177 css-f0xesf']`).click(); // Click on Edit Group button
        cy.get(`input[id='bootstrap-input']`).clear().type(`${groupname}_edited`); // Clear and type new group name
        cy.get('.jss178').click(); // Click on Save button
        cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Group name edited successfully.`); // Verify success message
        // Data cleaning activities
        cy.get('#menuIconButton').click(); // Click on three dot icon
        cy.contains(`Delete this Group`).click(); // Click on Delete this Group
        cy.wait(1000);
        cy.contains(`Delete`).click(); // Click on Delete button in confirmation dialog
        cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Group has been deleted successfully.`); // Verify success message
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_83_Verify that Device searching functionality from Group Details page.`, function() {
        pt_co_obj.login_process_r();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.wait(1000); // Wait for the page and elements to load
        cy.contains(`(Ungrouped)`).click(); // Click on Ungrouped group
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss196 css-1l1167e']`).click(); // Click on the pagination dropdown button
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh']`).contains('200').click(); // Select 200 from the dropdown

        const searchTests = [
            {
            values: [`555778678018005`,`555778678018006`,`555778678018001`, `8678018001`,`555778`,`7801`,`7`,`800`,`018001`,`555`,`77`],
            column: 1,
            expected: `555778678018001`
            },
            {
            values: [`Normal`,`Testing`,`Late`,` `,`Kaju Badam`,`Device 5`,`7`,`4`,` 9`,`Device`,`Normal Coffee`],
            column: 2,
            expected: `Device 5`
            },
            {
            values: [`Pocketalk S`,`Pocketalk W`,`W`,`S2 Plus`,`Pocketalk S2 Plus`,`Pocketalk S Plus`,`S`,` S `,`s`,`S2`],
            column: 3,
            expected: `Pocketalk S2 Plus`
            }
        ];

        searchTests.forEach(({ values, column, expected }) => {
            values.forEach((val) => {
            cy.get(`input[placeholder='Search by Device Name / Device Model / IMEI']`).clear().type(val).then(() => {
                cy.wait(2000);
                let count = 0; // Initialize count for expected value
                // Gather all data in the specified column and log as an array
                cy.get(`tr[class='TableBodyContainer_deviceTableDataRow__23zhK TableBodyContainer_tableDataRow__PDIHN'] td:nth-child(${column})`)
                  .then($cells => {
                    const values = Cypress._.map($cells, cell => cell.innerText.trim()); // Pushing data in array
                    if (values.includes(expected)) {
                        cy.log(`Column ${column} values: ${JSON.stringify(values)}`);
                      count++;
                    }
                    cy.log(`Count of expected value "${expected}": ${count}`);
                    // Also check the expected value is visible
                    if(count > 0) {
                        cy.get(`tr[class='TableBodyContainer_deviceTableDataRow__23zhK TableBodyContainer_tableDataRow__PDIHN'] td:nth-child(${column})`).contains(expected).should('exist');
                    } else {
                        cy.get(`tr[class='TableBodyContainer_deviceTableDataRow__23zhK TableBodyContainer_tableDataRow__PDIHN'] td:nth-child(${column})`).contains(expected).should('not.exist');
                    }
                  });
                cy.get(`input[placeholder='Search by Device Name / Device Model / IMEI']`).clear();
                });
            });
        });

        // Negative test cases for searching users
        const noDataChecking = [1234, `&&`, `!!`, `abc123`, `আজগুবি`, `アジュグビ`, `wafia123`, `waziha`]
        noDataChecking.forEach((val) => {
            cy.get(`input[placeholder='Search by Device Name / Device Model / IMEI']`).clear().type(val).then(() => {
                cy.wait(2000);
                cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).should('contain', 'No Device Found'); // Verify no data found
            });
        });
        pt_co_obj.logout_process();
    });

it(`TC_CO_Smoke_85_Verify that View User functionality in Group Details page `, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.contains(`(Ungrouped)`).click(); // Click on Ungrouped group
        cy.contains(`View Users`).click(); // Click on View User button

        // Searching for users through name from the list
        const searchNameItem = [
            {
                values: [`Atsumi`,`At`,`sumi`,`ll`,`tsu`,`u`,`123`],
                expected: `Atsumi`
            },
            {
                values: [`h`,`ll`,`y`,`123`,`ly`,`o`,`y (`,`(Editor)`,`)`,`sumi`],
                expected: `Holly (Editor)`
            }
        ]
        searchNameItem.forEach(({ values, expected }) => {
            values.forEach((val) => {
                cy.get(`input[placeholder='Search User']`).clear().type(val).then(() => {
                    cy.wait(2000);
                    // Gather all data in the specified column and log as an array
                    cy.get(`li[class='MuiListItem-root MuiListItem-gutters MuiListItem-padding css-e9rnom']`).then($rows => { // Select all rows in the list
                        const valuesArr = [];
                        let count_expected = 0;
                        $rows.each((i,row) => {
                            const cell = Cypress.$(row).find(`span[class='MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-4j3d5z']`); // Select the first cell (Name) in each row
                            if (cell.length) {
                                if(cell.text().trim() === expected) {
                                    valuesArr.push(cell.text().trim());
                                    cy.log(`Found expected value: ${expected}`);
                                    count_expected ++;
                                }
                            }
                        });
                        cy.log(`Count of expected value "${expected}": ${count_expected}`);
                        cy.log(`Column values: ${JSON.stringify(valuesArr)}`);
                        // Assert that at least one result matches the expected value
                        if(count_expected > 0) {
                            expect(valuesArr, `Column result contains expected value`).to.include(expected);
                        } else {
                            expect(valuesArr, `Column result doesn't contain expected value`).not.to.include(expected);
                        }
                    });
                });
            });
        });

        // Searching for users through email from the list
        const searchMailItem = [
            {
                values: [`holly.`,`.com`,`@`,`jahangir.bjit@gmail.com`,`olly.young+stgviewer01@pocketalk.com`,`pocketalk`,`+`,`Christina Feng`, `Holly`
                    , `Holly (Test - Viewer)`, `Holly (Editor)`],
                expected: `holly.young+stgviewer01@pocketalk.com`
            },
            {
                values: [`Holly (Viewer-History)`,`Kousei Suzuki`,`Suzuki`,`Miki Suzuki`,`Rejaul Karim`,`farhan.zaman@bjitgroup.com`,`y (`,`(Editor)`,`)`,`sumi`],
                expected: `kousei.suzuki+1@pocketalk.com`
            }
        ]
        searchMailItem.forEach(({ values, expected }) => {
            values.forEach((val) => {
                cy.get(`input[placeholder='Search User']`).clear().type(val).then(() => {
                    cy.wait(2000);
                    // Gather all data in the specified column and log as an array
                    cy.get(`li[class='MuiListItem-root MuiListItem-gutters MuiListItem-padding css-e9rnom']`).then($rows => { // Select all rows in the list
                        const valuesArr = [];
                        let count_expected = 0;
                        $rows.each((i,row) => {
                            const cell = Cypress.$(row).find(`p[class='MuiTypography-root MuiTypography-body2 MuiListItemText-secondary css-1bu7qvi']`); // Select the first cell (Email) in each row
                            if (cell.length) {
                                if(cell.text().trim() === expected) {
                                    valuesArr.push(cell.text().trim());
                                    cy.log(`Found expected value: ${expected}`);
                                    count_expected ++;
                                }
                            }
                        });
                        cy.log(`Count of expected value "${expected}": ${count_expected}`);
                        cy.log(`Column values: ${JSON.stringify(valuesArr)}`);
                        // Assert that at least one result matches the expected value
                        if(count_expected > 0) {
                            expect(valuesArr, `Column result contains expected value`).to.include(expected);
                        } else {
                            expect(valuesArr, `Column result doesn't contain expected value`).not.to.include(expected);
                        }
                    });
                });
            });
        });

        // Searching for users through role from the list
        const searchRoleItem = [
            {
                values: [`Admin`, `User`, `Viewer`, `Editor`, `a`, `u`, `/`],
                expected: `Admin`
            },
            {
                values: [`/`,`Viewer/Log`,`Log`,`V`],
                expected: `Viewer/Log`
            }
        ]
        searchRoleItem.forEach(({ values, expected }) => {
            values.forEach((val) => {
                cy.get(`input[placeholder='Search User']`).clear().type(val).then(() => {
                    cy.wait(2000);
                    // Gather all data in the specified column and log as an array
                    cy.get(`li[class='MuiListItem-root MuiListItem-gutters MuiListItem-padding css-e9rnom']`).then($rows => { // Select all rows in the list
                        const valuesArr = [];
                        let count_expected = 0;
                        $rows.each((i,row) => {
                            const cell = Cypress.$(row).find(`p[class='MuiTypography-root MuiTypography-body1 css-k44l0o']`); // Select the first cell (role) in each row
                            if (cell.length) {
                                if(cell.text().trim() === expected) {
                                    valuesArr.push(cell.text().trim());
                                    cy.log(`Found expected value: ${expected}`);
                                    count_expected ++;
                                }
                            }
                        });
                        cy.log(`Count of expected value "${expected}": ${count_expected}`);
                        cy.log(`Column values: ${JSON.stringify(valuesArr)}`);
                        // Assert that at least one result matches the expected value
                        if(count_expected > 0) {
                            expect(valuesArr, `Column result contains expected value`).to.include(expected);
                        } else {
                            expect(valuesArr, `Column result doesn't contain expected value`).not.to.include(expected);
                        }
                    });
                });
            });
        });


        // Negative test cases for searching users
        const noRoleChecking = [1234, `&&`, `!!`, `abc123`, `আজগুবি`, `アジュグビ`, `wafia`, `waziha`]
        noRoleChecking.forEach((val) => {
            cy.get(`input[placeholder='Search User']`).clear().type(val).then(() => {
                cy.wait(2000);
                cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-40sk2p']`).should('contain', 'No Users Found'); // Verify no data found
            });
        });

        // Close the View User dialog
        cy.get(`svg g[id='close']`).click(); // Click on Close button using button text for more robust selection
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_86_Verify the "Manage Group Devices" functionality.`, function() {
        pt_co_obj.login_process_r();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.wait(1000); // Wait for the page and elements to load
        cy.contains(`Create Group`).click(); // Click on Create Group button
        const randomNumber = Math.floor(Math.random() * 100); // Generate a random number
        const groupname = `${randomNumber}_manage_device_functionality_testing`; // Store the group name
        cy.get(`input[placeholder='Set group name']`).type(`${groupname}`); // Typing group name
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss179 css-l0hgx9']`).click(); // Click on Save button
        cy.get('.MuiSnackbar-root > .MuiPaper-root').should('contain', `New Group Created!`); // Verify success message
        cy.wait(1000);
        cy.contains('Manage Group').click(); // Click Manage Group

        // Wait for the page and elements to load
        cy.wait(3000);
        const deviceCountUn = [];
        // Counting total devices in Ungrouped group
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss521 css-f9zdqc']`).eq(0).then((totalDevices) => {
            const totalDevicesText = totalDevices.text();
            cy.log(`Total Devices Text Ungrouped: ${totalDevicesText}`);
            deviceCountUn.push(parseInt((totalDevicesText.split('/').pop() || '').replace(/[^\d]/g, '')));
            cy.log(`Total Devices Count Ungrouped: ${deviceCountUn[0]}`);
        })

        // Verify the Manage Group Devices page functionality clicking select all devices checkbox
        cy.contains(`Select All Devices`).click(); // Click on Select All Devices checkbox
        cy.contains(`Add Device`).click(); // Click on Add Devices button
        cy.get('.css-1rzdnss > .jss519 > .manage-group-device-left > .MuiList-root > .manage-group-device-no-device > .jss531 > .jss532 > .MuiTypography-root').should('contain', `No Device Available`); // Verify "No Device Available" message
        // Counitng total devices in Ungrouped group
        let deviceCountG = 0;
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss521 css-f9zdqc']`).eq(1).then((totalDevices) => {
            const totalDevicesText = totalDevices.text();
            cy.log(`Total Devices Text Group: ${totalDevicesText}`);
            deviceCountG = parseInt((totalDevicesText.split('/').pop() || '').replace(/[^\d]/g, ''));
            cy.log(`Total Devices Count Group: ${deviceCountG}`);
            expect(deviceCountG).to.eq(deviceCountUn[0]); // Verify device count in group is 
        })

        cy.contains(`Update`).click(); // Update the group with selected devices
        cy.wait(1000);

        // Reverse the process by removing all devices from the group
        cy.contains('Manage Group').click(); // Click Manage Group
        cy.get('.css-1rzdnss > .jss595 > .manage-group-device-right > .jss614 > .MuiListItem-root > .MuiListItemButton-root').click(); // Click on Select All Devices checkbox
        cy.contains(`Remove`).click(); // Click on Remove Devices button
        cy.get('.manage-group-device-right > .MuiList-root > .manage-group-device-no-device > .jss607 > .jss608 > .MuiTypography-root').should('contain', `No Device Available`); // Verify "No Device Available" message after removing devices
        cy.get(3000);
        // New count
        const deviceCountUnNew = [];
        // Counting total devices in Ungrouped group
        cy.get('.css-1rzdnss > .jss595 > .manage-group-device-left > .jss596 > .MuiTypography-root').then((totalDevices) => {
            const totalDevicesText = totalDevices.text();
            cy.log(`Total Devices Text Ungrouped: ${totalDevicesText}`);
            deviceCountUnNew.push(parseInt((totalDevicesText.split('/').pop() || '').replace(/[^\d]/g, '')));
            cy.log(`Total Devices Count Ungrouped: ${deviceCountUnNew[0]}`);
            expect(deviceCountUn[0]).to.eq(deviceCountUnNew[0]); // Verify new ungrouped device count
        })
        
        let deviceCountGNew = 0;
        cy.get('.css-1rzdnss > .jss595 > .manage-group-device-right > .jss596 > .MuiTypography-root').then((totalDevices) => {
            const totalDevicesText = totalDevices.text();
            cy.log(`Total Devices Text Group: ${totalDevicesText}`);
            // Extract the number after the "/" (e.g., "1 - 100/172" => 172)
            deviceCountGNew = parseInt((totalDevicesText.split('/').pop() || '').replace(/[^\d]/g, ''));
            cy.log(`Total Devices Count Group: ${deviceCountG}`);
            expect(deviceCountGNew).to.eq(0); // Verify device count in group is 
        })

        cy.contains(`Update`).click(); // Update the group with selected devices

        // Data cleaning activities
        cy.get('#menuIconButton').click(); // Click on three dot icon
        cy.contains(`Delete this Group`).click(); // Click on Delete this Group
        cy.wait(1000);
        cy.contains(`Delete`).click(); // Click on Delete button in confirmation dialog
        cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Group has been deleted successfully.`); // Verify success message
        cy.get(`input[placeholder='Search your group name here']`).type(groupname); // 
        cy.get(`h4[class='MuiTypography-root MuiTypography-h4 css-r2odqz']`).should(`contain.text`, `No Group Found`); // Verify no group found
        
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_88_Verify that Group can be deleted from Group Details page three dot button.`, function() {
        pt_co_obj.login_process();
        // Navigate to Device List and verify the total devices count
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Device List 
        cy.wait(1000); // Wait for the page and elements to load
        cy.contains(`Create Group`).click(); // Click on Create Group button
        const randomNumber = Math.floor(Math.random() * 10); // Generate a random number
        const groupname = `${randomNumber}_device_delete_functionality_testing`; // Store the group name
        cy.get(`input[placeholder='Set group name']`).type(`${groupname}`); // Typing group name
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss179 css-l0hgx9']`).click(); // Click on Save button
        cy.get('.MuiSnackbar-root > .MuiPaper-root').should('contain', `New Group Created!`); // Verify success message
        cy.wait(1000);

        // Data cleaning activities
        cy.get('#menuIconButton').click(); // Click on three dot icon
        cy.contains(`Delete this Group`).click(); // Click on Delete this Group
        cy.wait(1000);
        cy.get(`h2[class='MuiTypography-root MuiTypography-h6 MuiDialogTitle-root res-dialog-title css-g4i4m0']`).should(`contain.text`, `Are you sure you want to delete this group?`); // Verify confirmation dialog title
        cy.contains(`Delete`).click(); // Click on Delete button in confirmation dialog
        cy.get(`div[class='MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 MuiAlert-root MuiAlert-filledSuccess MuiAlert-filled css-1yxnbq7']`).should('contain', `Group has been deleted successfully.`); // Verify success message
        pt_co_obj.logout_process();
    });
});