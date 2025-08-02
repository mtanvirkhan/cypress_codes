/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./pod.js";

describe(`Smoke testing in QA Environment`, function() {

    it(`TC_CO_Smoke_1_Verify that user can login successfully with valid credential.`, function() {
        pt_co_obj.successful_response().then((response) => {
            // Use cy.wrap() properly to check if the response contains the status code
            cy.wrap(response.status.toString()).should('eq', '200');
        });
       pt_co_obj.login_process();
       //screenshot_obj.screenshot(1);
       pt_co_obj.logout_process();
    })

    // it(`TC_CO_Smoke_2_Verify that user cannot login with invalid credential.`, function() {
    //     login_obj.successful_response().then((response) => {
    //         // Assert that the response status code is 200
    //         expect(response.status).to.eq(200);
    //     });
    //     login_obj.visit_url();
    //     cy.get(`input[id='username']`).type(`tanvir.khan@bjitgroup.com`);
    //     cy.get(`input[id='password']`).type(`0099330027`);
    //     cy.get(`button[type='submit']`).click();
    //     // Assertion of accessing in dashboard
    //     cy.get(`span[id='error-element-password']`).then(($element) => {        
    //         if($element.text().includes(`Email address or password is wrong.`)) {
    //             cy.wrap($element.text()).should(`contain`, `Email address or password is wrong.`);
    //         }
    //     });
    // })

it(`TC_CO_Smoke_7_Verify that no UI degradation is showing in Dashboard page after password reset.`, function() {

        // Four type of assertion we can perform for UI testing:
        // 1. Each element visibility
        // 2. Compare each element position with the VIEWPORT
        // 3. Compare each element position with the MOTHER element
        // 4. Using screenshot for visual regression testing 

        pt_co_obj.login_process();

        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);

        // 1. Each element visibility
        cy.get(`div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`).should('be.visible');
        cy.get(`svg[class='jss93']`).should('be.visible');
        //cy.get(`span[class='MuiBadge-root jss96 css-1rzb3uu']`).should('be.visible'); // this element is vanished
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).should('be.visible');
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`).should('be.visible');
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).should('be.visible');

        // 2. Compare each element position with with the VIEWPORT
        const selectors = [
            `div[class='MuiToolbar-root MuiToolbar-gutters MuiToolbar-regular jss92 css-i6s8oy']`,
            `svg[class='jss93']`,
            //`span[class='MuiBadge-root jss96 css-1rzb3uu']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`,
            `p[class='MuiTypography-root MuiTypography-body1 jss124 css-keaqdi']`,
            `button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`
        ];
        selectors.forEach((selector) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            cy.get(selector).then(($element) => {
            const rect = $element[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
            });
        });

        // 3. Compare each element position with the MOTHER element
        const sub_selectors = [
            `svg[class='jss93']`,
            //`span[class='MuiBadge-root jss96 css-1rzb3uu']`,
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
        //screenshot_obj.screenshot(7);
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_8_Verify that after login successfully user redirected to Dashboard page.`, function() {
        pt_co_obj.login_process();
        cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
            // Use cy.wrap() properly to check if the response contains the status code
            cy.wrap(response.status.toString()).should('eq', '200');
        });
        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);
        // Assertion
        cy.get(`div[class='jss128']`).each(($element) => {
            const text = $element.text();
            // The expect assertion is used for Chai-style assertions.
            //The cy.wrap().should('contain') syntax is used for Cypress assertion chaining.
            if (text.includes('Dashboard')) {
                cy.wrap(text).should(`contain`, 'Dashboard');
                expect(text).to.include('Dashboard');
            }
            if (text.includes('Device Manager')) {
                cy.wrap(text).should(`contain`, 'Device Manager');
                expect(text).to.include('Device Manager');
            }
            if (text.includes('Reports')) {
                cy.wrap(text).should(`contain`, 'Reports');
                expect(text).to.include('Reports');
            }
        });
        //screenshot_obj.screenshot(8);
        pt_co_obj.logout_process();
    })

    it(`TC_CO_Smoke_9_Verify that Dashborad page "Period Selection Master" tab is showing correctly on top `, function() {
        pt_co_obj.login_process();
        cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
            // Use cy.wrap() properly to check if the response contains the status code
            cy.wrap(response.status.toString()).should('eq', '200');
        });
        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        cy.get(`html`).should(`have.attr`, `lang`, `en`);
        // ------------------------------------Assertion part------------------------------
       
        cy.log(`Alternative and effcient code`);
        const checkValues = ['All', 'This Week', 'Previous Week', 'This Month', 'Previous Month', 'This Year', 'Previous Year'];
        const index = 0;
        cy.get(`div[class='jss29 MuiBox-root css-0']`).each(($element) => {
            cy.log(`${$element}: ${$element.text()}`);
            checkValues.forEach((value) => {
                cy.log(`checkvalues[${index + 1}]: ${value}`);
                if($element.text().includes(value)) {
                    cy.wrap($element).should(`contain`, value); // Cypress assertion chaining
                    expect($element.text()).to.include(value); // Chai-style assertion
                }
            })
            if($element.text().includes(`This Month`)) {
                cy.contains('This Month').should('be.visible').and('have.css', 'font-weight', '600');
            }
        });
        //screenshot_obj.screenshot(9);
        pt_co_obj.logout_process();
    })

    // Using intercept() method: while the API is called and predefined intecept method returns the reponse information
    it(`TC_CO_Smoke_10_Verify that Dashborad page "Total Devices Registered" information is showing correctly.`, function() {
        cy.intercept({
            method: 'GET',
            url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/dashboard-device-info'
        }
        ).as(`output`);
        pt_co_obj.login_process();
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
                //expect(totalDeviceCount).to.eq(143190);
                expect(total_device_count).to.eq(totalDeviceCount);
            })
        });
        //screenshot_obj.screenshot(10);
        pt_co_obj.logout_process();
    });
    
    it(`TC_CO_Smoke_11_Verify that Dashborad page "Total Translation" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process();
        cy.request(`https://cw-console.us.qa.pocketalk.com/dashboard`).then((response) => {
            // Use cy.wrap() properly to check if the response contains the status code
            cy.wrap(response.status.toString()).should('eq', '200');
        });
        cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
        // Assertion
        cy.get(`div[class='jss29 MuiBox-root css-0']`).then((element) => {
            if(element.text().includes(`All`)) {
                cy.wrap(element.text()).should(`contain`, `All`);
            }
        });
        cy.get(`div[class='stats-col-inner-row MuiBox-root css-gg4vpm']`).should(`contain`, `Total Translations`);
        cy.contains('All').click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).should(`contain`, `0`);
        //screenshot_obj.screenshot(11);
        pt_co_obj.logout_process();
    })

    // Using intercept() method: while the API is called and predefined intecept method returns the reponse information
    it(`TC_CO_Smoke_56_Verify that Total Devices number is showing correct in Device List page`, function() {
        cy.intercept({
            method: 'GET',
            url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId='
        }).as(`response1`);
        cy.intercept({
            method: 'GET',
            url: 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId='
        }).as(`response2`);
        pt_co_obj.login_process();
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
        //screenshot_obj.screenshot(56);
        pt_co_obj.logout_process();
    });

    // This case is commented out for its export functionality is not working properly due to 140K no of devices
    // it(`TC_CO_Smoke_80_Verify that "Export Data" operation in Device Details page.`, function() {
    //     pt_co_obj.login_process();
    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list-export`
    //     }).as(`response`);
    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId=`
    //     }).as(`deviceCount`);
    //     cy.contains(`Device Manager`).click();
    //     cy.contains(`Devices`).click();
    //     cy.get(`div[class='select-group MuiBox-root css-hk1n4y']`).click();
    //     cy.contains(`All`).click();
    //     cy.wait(10000);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).invoke(`text`).then((element) => {
    //         const deviceCount = parseInt(element.replace(/\D/g, ''));
    //         cy.log(deviceCount);
    //         cy.wait(`@deviceCount`, {timeout: 60000}).then((interception) => {
    //             expect(deviceCount).to.eq(interception.response.body.details.totalDeviceCount);
    //         })
    //     })
    //     cy.get(`button[aria-label='ExportData']`).click();
    //     cy.wait(`@response`, {timeout: 10000}).then((interception) => {
    //         cy.log(`status code: ${interception.response.statusCode}`);
    //         expect(interception.response.statusCode).to.eq(200);
    //     })
    //     //screenshot_obj.screenshot(80);
    //     pt_co_obj.logout_process();
    // });

    it(`TC_CO_Smoke_113_Verify that Time Translated page functionalities are working fine.`, function() {
        pt_co_obj.login_process();
        cy.contains(`Reports`).click();
        cy.contains(`Times Translated`).click();
        
        //-------------------1. Period Selection-------------------------
        //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
        });
        //screenshot_obj.screenshot(113, `period_Dec 2024 - Dec 2024`);
        //-------------------Assertion Calendar (Jan 2024 - Dec 2024) Switch view is Day-------------------
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Jan 2024 - Dec 2024`);
        });
        //screenshot_obj.screenshot(113, `period_Jan 2024 - Dec 2024`);
        //-------------------Assertion Calendar (Jan 2023 - Dec 2024) Switch view is Day-------------------
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`button[class='changeYearButton leftButtonChange']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
        cy.get(`div[class='rightCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Jan 2023 - Dec 2024`);
        });
        //screenshot_obj.screenshot(113, `period_Jan 2023 - Dec 2024`);
        //-------------------Assertion Calendar (Jan 2023 - Jan 2025) Switch view is Day-------------------
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`button[class='changeYearButton leftButtonChange']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
        cy.get(`button[class='changeYearButton rightButtonChange']`).click();
        cy.get(`div[class='rightCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Jan 2023 - Jan 2025`);
        });
        //screenshot_obj.screenshot(113, `period_Jan 2023 - Jan 2025`);

        //-------------------2. Switch view (Day, Week, Month)-------------------
        const array_switch_view = [`Day`, `Week`, `Month`];
        //-------------------Assertion all Switch view alternative way forEach(array_element, index)-------------------
        array_switch_view.forEach((array_element, index) => {
            cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
            cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).then((element) => {
                const switch_view = element.text().trim();
                expect(switch_view).to.eq(array_element);
                cy.wrap(element).click();
            });
            //screenshot_obj.screenshot(113, `switch view: ${array_element}`);
        });

        //--------------------3. Export Data-------------------
        //-------------------Selecting (Jan 2025 - Jan 2025) from right calender-------------------
        cy.reload();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`div[class='rightCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Jan 2025 - Jan 2025`);
        });
        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202501&to=202501&view=d`
        }).as(`response_day`);

        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202501&to=202501&view=w`
        }).as(`response_week`);

        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202501&to=202501&view=m`
        }).as(`response_month`);
        const array_switch_views = [`day`, `week`, `month`];
        array_switch_views.forEach((switch_view, index) => {
            cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
            cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
            cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
            cy.wait(`@response_${switch_view}`, {timeout: 1000}).then((interception) => {
                cy.log(`status code: ${interception.response.statusCode}`);
                expect(interception.response.statusCode).to.eq(200);
                //screenshot_obj.screenshot(113, `Export Data is working for switch view: ${switch_view}`);
            });
        });

        //--------------------4. Directed to the Device Details page for exisiting IMEIs-------------------
        //-------------------Selecting (Jan 2025 - Jan 2025) from right calender-------------------
        cy.reload();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
        });
        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=746189978009109`
        }).as(`deviceInfo`);
        cy.get(`div[class='MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-adornedEnd jss201 search-input  css-pc2lyt']`).type(`746189978009109`);
        pt_co_obj.wait_time1();
        cy.get(`div[class='MuiBox-root css-0']`).contains(`746189978009109`).click();
        cy.wait(`@deviceInfo`, {timeout: 2000}).then((interception) => {
            cy.log(`status code: ${interception.response.body.statusCode}`);
            expect(interception.response.statusCode).to.eq(200);
            const deviceInfo = interception.response.body.details.deviceInfo;
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`).eq(0).invoke(`text`).then((imei) => {
                expect(imei).to.eq(deviceInfo.imei);
            })
            //screenshot_obj.screenshot(113, `Directed to the Device Details page for exisiting IMEIs`);
        });

        //--------------------5. Pagination-------------------
        cy.go('back');
        cy.reload();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
        });

        const displays = [`30`, `50`, `100`, `200`];
        //----------------------1st page----------------------
        displays.forEach((display, index) => {
            cy.get(`div[class='MuiFormControl-root css-59uxro']`).eq(1).click();
            cy.get(`div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
            cy.wait(1000); // wait for elements to load
            cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((elemetns) => {
                cy.log(`Elements length: ${elemetns.length}`);
                expect(elemetns.length).to.eq(parseInt(display));
            });
            //screenshot_obj.screenshot(113, `Pagination 1st page assertion: ${display}`);
        });
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-d4n3ca']`).click();
        //----------------------2nd page----------------------
        displays.forEach((display, index) => {
            cy.get(`div[class='MuiFormControl-root css-59uxro']`).eq(1).click();
            cy.get(`div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
            cy.wait(1000); // wait for elements to load
            cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((elemetns) => {
                cy.log(`Elements length: ${elemetns.length}`);
                expect(elemetns.length).to.eq(parseInt(display));
            });
            //screenshot_obj.screenshot(113, `Pagination 2nd page assertion: ${display}`);
        });
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-fke4nk']`).click();
        //----------------------last page----------------------
        displays.forEach((display, index) => {
            cy.get(`div[class='MuiFormControl-root css-59uxro']`).eq(1).click();
            cy.get(`div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
            cy.wait(1000); // wait for elements to load
            cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((elemetns) => {
                cy.log(`Elements length: ${elemetns.length}`);
                expect(elemetns.length).to.eq(parseInt(display));
            });
            //screenshot_obj.screenshot(113, `Pagination last page assertion: ${display}`);
        });
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_117_Verify that Time Translated page functionalities are working fine.`, function() {
        pt_co_obj.login_process();

        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202412&to=202412&view=d`
        }).as(`response_day`);

        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202412&to=202412&view=w`
        }).as(`response_week`);

        cy.intercept({
            method: `GET`,
            url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202412&to=202412&view=m`
        }).as(`response_month`);

        cy.contains(`Reports`).click();
        cy.contains(`Times Translated`).click();
        //--------------------Export Data-------------------
        //-------------------Selecting (Dec 2024 - Dec 2024) from right calender-------------------
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
        cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
        cy.get(`button[class='applyButton']`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
            const date_text = element.text();
            expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
        });

        //--------------------------------Exporting data switch view is day--------------------------------
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(0).click();
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
        cy.wait(`@response_day`, {timeout: 5000}).then((interception) => {
            cy.log(`status code: ${interception.response.statusCode}`);
            expect(interception.response.statusCode).to.eq(200);            
        });
        cy.wait(5000);
        const expectedHeaders_day = [
            `IMEI`, `ICCID`, `Device name`, `Group name`, `Product name`, `Times translated (Total for the period)`,
            `2024/12/1`, `2024/12/2`, `2024/12/3`, `2024/12/4`, `2024/12/5`, `2024/12/6`, `2024/12/7`,
            `2024/12/8`, `2024/12/9`, `2024/12/10`, `2024/12/11`, `2024/12/12`, `2024/12/13`, `2024/12/14`,
            `2024/12/15`, `2024/12/16`, `2024/12/17`, `2024/12/18`, `2024/12/19`, `2024/12/20`, `2024/12/21`,
            `2024/12/22`, `2024/12/23`, `2024/12/24`, `2024/12/25`, `2024/12/26`, `2024/12/27`, `2024/12/28`,
            `2024/12/29`, `2024/12/30`, `2024/12/31`
        ];
        cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
            cy.log(`day_CSV: ${csv}`);
            const rows = csv.split('\n');
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
                let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
                let data = parseInt(split_elements[1].trim());
                cy.log(data); // Should log "2950"
                expect(rows.length).to.eq(data + 2); // Header and last line count
            });
        const headers = rows[0].split(',').map(header => header.trim());
        expect(headers).to.deep.equal(expectedHeaders_day);
        });
        //--------------------------------Exporting data switch view is week--------------------------------
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(1).click();
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
        cy.wait(`@response_week`, {timeout: 5000}).then((interception) => {
            cy.log(`status code: ${interception.response.statusCode}`);
            expect(interception.response.statusCode).to.eq(200);            
        });
        cy.wait(5000);
        const expectedHeaders_week = [`IMEI`,`ICCID`, `Device name`, `Group name`, `Product name`, `Times translated (Total for the period)`, `2024 12/1～12/7`, `2024 12/8～12/14`, `2024 12/15～12/21`, `2024 12/22～12/28`, `2024 12/29～12/31`]; // replace with actual headers
        cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
            cy.log(`week_CSV: ${csv}`);
            const rows = csv.split('\n');
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
                let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
                let data = parseInt(split_elements[1].trim());
                cy.log(data); // Should log "2950"
                expect(rows.length).to.eq(data + 2); // Header and last line count
            });
        const headers = rows[0].split(',').map(header => header.trim());
        expect(headers).to.deep.equal(expectedHeaders_week);
        });
        //--------------------------------Exporting data switch view is month--------------------------------
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(2).click();
        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
        cy.wait(`@response_month`, {timeout: 5000}).then((interception) => {
            cy.log(`status code: ${interception.response.statusCode}`);
            expect(interception.response.statusCode).to.eq(200);            
        });
        cy.wait(5000);
        //-----------------Header assertion-------------------------------
        const expectedHeaders_month = [`IMEI`,`ICCID`, `Device name`, `Group name`, `Product name`, `Times translated (Total for the period)`, `2024/12`];
        cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
            cy.log(`month_CSV: ${csv}`);
            const rows = csv.split('\n');
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
                let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
                let data = parseInt(split_elements[1].trim());
                cy.log(data); // Should log "2950"
                expect(rows.length).to.eq(data + 2); // Header and last line count
            });
            const headers = rows[0].split(',').map(header => header.trim());
            expect(headers).to.deep.equal(expectedHeaders_month);
        });
        //-----------------Multiple row data assertion-------------------------------
        cy.wait(10000);
        for(let i = 0; i < 10; i ++) {
            const front_data = [];
            cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).eq(i).then(($row) => {
                cy.wrap($row).find('td').each(($cell) => {
                    cy.wrap($cell).invoke('text').then((cell_text) => {
                    front_data.push(cell_text.trim());
                    });
                });
            }).then(() => {
                front_data[1] = ``;
                front_data[2] = `""`;
                front_data[3] = `""`;
            });
    
            cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
                const rows = csv.split(`\n`);
                const row_Data = rows[i+1].split(`,`).map((data) => data.trim());
                cy.log(`Row[${i+1}] assertion is completed.`)
                expect(front_data).to.deep.equal(row_Data);
            })
        } 
        pt_co_obj.logout_process();
    });
})