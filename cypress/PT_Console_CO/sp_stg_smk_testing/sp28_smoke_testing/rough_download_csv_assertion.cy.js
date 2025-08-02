/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./pod.js";

describe(`download csv and assertion`, function() {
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
    //         cy.wait(`@deviceCount`, {timeout: 10000}).then((interception) => {
    //             expect(deviceCount).to.eq(interception.response.body.details.totalDeviceCount);
    //         })
    //     })
    //     cy.get(`button[aria-label='ExportData']`).click();
    //     cy.wait(`@response`, {timeout: 10000}).then((interception) => {
    //         cy.log(`status code: ${interception.response.statusCode}`);
    //         expect(interception.response.statusCode).to.eq(200);
    //     })
    //     screenshot_obj.screenshot(80);
    //     cy.wait(5000);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_CO_Smoke_113_Verify that Time Translated page functionalities are working fine.`, function() {
    //     pt_co_obj.login_process();
    //     cy.contains(`Reports`).click();
    //     cy.contains(`Times Translated`).click();
        
    //     //-------------------1. Period Selection-------------------------
    //     //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
    //     });
    //     //screenshot_obj.screenshot(113, `period_Dec 2024 - Dec 2024`);
    //     //-------------------Assertion Calendar (Jan 2024 - Dec 2024) Switch view is Day-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Jan 2024 - Dec 2024`);
    //     });
    //     //screenshot_obj.screenshot(113, `period_Jan 2024 - Dec 2024`);
    //     //-------------------Assertion Calendar (Jan 2023 - Dec 2024) Switch view is Day-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`button[class='changeYearButton leftButtonChange']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
    //     cy.get(`div[class='rightCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Jan 2023 - Dec 2024`);
    //     });
    //     //screenshot_obj.screenshot(113, `period_Jan 2023 - Dec 2024`);
    //     //-------------------Assertion Calendar (Jan 2023 - Jan 2025) Switch view is Day-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`button[class='changeYearButton leftButtonChange']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
    //     cy.get(`button[class='changeYearButton rightButtonChange']`).click();
    //     cy.get(`div[class='rightCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Jan 2023 - Jan 2025`);
    //     });
    //     //screenshot_obj.screenshot(113, `period_Jan 2023 - Jan 2025`);

    //     //-------------------2. Switch view (Day, Week, Month)-------------------
    //     const array_switch_view = [`Day`, `Week`, `Month`];
    //     // for(let i = 0; i < array_switch_view.length; i++) {
    //     //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(i).then((element) => {
    //     //         const switch_view = element.text().trim();
    //     //         expect(switch_view).to.eq(array_switch_view[i]);
    //     //         cy.wrap(element).click();
    //     //     });
    //     //     screenshot_obj.screenshot(117, `switch view: ${array_switch_view[i]}`);
    //     // };

    //     //-------------------Assertion all Switch view alternative way forEach(element)-------------------
    //     // array_switch_view.forEach((array_element) => {
    //     //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).contains(array_element).then((element) => {
    //     //         const switch_view = element.text().trim();
    //     //         expect(switch_view).to.eq(array_element);
    //     //         cy.wrap(element).click();
    //     //     });
    //     //     screenshot_obj.screenshot(117, `switch view: ${array_element}`);
    //     // });

    //     //-------------------Assertion all Switch view alternative way forEach(array_element, index)-------------------
    //     array_switch_view.forEach((array_element, index) => {
    //         cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //         cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).then((element) => {
    //             const switch_view = element.text().trim();
    //             expect(switch_view).to.eq(array_element);
    //             cy.wrap(element).click();
    //         });
    //         //screenshot_obj.screenshot(113, `switch view: ${array_element}`);
    //     });

    //     //--------------------3. Export Data-------------------
    //     //-------------------Selecting (Jan 2025 - Jan 2025) from right calender-------------------
    //     cy.reload();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='rightCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(0).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Jan 2025 - Jan 2025`);
    //     });
    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202501&to=202501&view=d`
    //     }).as(`response_day`);

    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202501&to=202501&view=w`
    //     }).as(`response_week`);

    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202501&to=202501&view=m`
    //     }).as(`response_month`);
    //     const array_switch_views = [`day`, `week`, `month`];
    //     array_switch_views.forEach((switch_view, index) => {
    //         cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //         cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
    //         cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
    //         cy.wait(`@response_${switch_view}`, {timeout: 1000}).then((interception) => {
    //             cy.log(`status code: ${interception.response.statusCode}`);
    //             expect(interception.response.statusCode).to.eq(200);
    //             //screenshot_obj.screenshot(113, `Export Data is working for switch view: ${switch_view}`);
    //         });
    //     });

    //     //--------------------4. Directed to the Device Details page for exisiting IMEIs-------------------
    //     //-------------------Selecting (Jan 2025 - Jan 2025) from right calender-------------------
    //     cy.reload();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
    //     });
    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/device-info?imei=746189978009109`
    //     }).as(`deviceInfo`);

    //     cy.get(`div[class='MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-adornedEnd jss201 search-input  css-pc2lyt']`).type(`746189978009109`);
    //     pt_co_obj.wait_time1();
    //     cy.get(`div[class='MuiBox-root css-0']`).contains(`746189978009109`).click();
    //     cy.wait(`@deviceInfo`, {timeout: 1000}).then((interception) => {
    //         cy.log(`status code: ${interception.response.body.statusCode}`);
    //         expect(interception.response.statusCode).to.eq(200);
    //         const deviceInfo = interception.response.body.details.deviceInfo;
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss257 css-f9zdqc']`).eq(0).invoke(`text`).then((imei) => {
    //             expect(imei).to.eq(deviceInfo.imei);
    //         })
    //         //screenshot_obj.screenshot(113, `Directed to the Device Details page for exisiting IMEIs`);
    //     });

    //     //--------------------5. Pagination-------------------
    //     cy.go('back');
    //     cy.reload();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
    //     });

    //     const displays = [`30`, `50`, `100`, `200`];
    //     //----------------------1st page----------------------
    //     displays.forEach((display, index) => {
    //         cy.get(`div[class='MuiFormControl-root css-59uxro']`).eq(1).click();
    //         cy.get(`div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
    //         cy.wait(1000); // wait for elements to load
    //         cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((elemetns) => {
    //             cy.log(`Elements length: ${elemetns.length}`);
    //             expect(elemetns.length).to.eq(parseInt(display));
    //         });
    //         //screenshot_obj.screenshot(113, `Pagination 1st page assertion: ${display}`);
    //     });
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-d4n3ca']`).click();
    //     //----------------------2nd page----------------------
    //     displays.forEach((display, index) => {
    //         cy.get(`div[class='MuiFormControl-root css-59uxro']`).eq(1).click();
    //         cy.get(`div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
    //         cy.wait(1000); // wait for elements to load
    //         cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((elemetns) => {
    //             cy.log(`Elements length: ${elemetns.length}`);
    //             expect(elemetns.length).to.eq(parseInt(display));
    //         });
    //         //screenshot_obj.screenshot(113, `Pagination 2nd page assertion: ${display}`);
    //     });
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-fke4nk']`).click();
    //     //----------------------last page----------------------
    //     displays.forEach((display, index) => {
    //         cy.get(`div[class='MuiFormControl-root css-59uxro']`).eq(1).click();
    //         cy.get(`div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(index).click();
    //         cy.wait(1000); // wait for elements to load
    //         cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).then((elemetns) => {
    //             cy.log(`Elements length: ${elemetns.length}`);
    //             expect(elemetns.length).to.eq(parseInt(display));
    //         });
    //         //screenshot_obj.screenshot(113, `Pagination last page assertion: ${display}`);
    //     });
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_CO_Smoke_117_day_Verify that Time Translated page functionalities are working fine.`, function() {
    //     pt_co_obj.login_process();

    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202412&to=202412&view=d`
    //     }).as(`response_day`);

    //     cy.contains(`Reports`).click();
    //     cy.contains(`Times Translated`).click();
    //     //--------------------Export Data-------------------
    //     //-------------------Selecting (Dec 2024 - Dec 2024) from right calender-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
    //     });

    //     //--------------------------------Exporting data switch view is day--------------------------------
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(0).click();
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
    //     cy.wait(`@response_day`, {timeout: 5000}).then((interception) => {
    //         cy.log(`status code: ${interception.response.statusCode}`);
    //         expect(interception.response.statusCode).to.eq(200);            
    //     });
    //     cy.wait(5000);
    //     const expectedHeaders_day = [
    //         `IMEI`, `ICCID`, `Device name`, `Group name`, `Product name`, `Times translated (Total for the period)`,
    //         `2024/12/1`, `2024/12/2`, `2024/12/3`, `2024/12/4`, `2024/12/5`, `2024/12/6`, `2024/12/7`,
    //         `2024/12/8`, `2024/12/9`, `2024/12/10`, `2024/12/11`, `2024/12/12`, `2024/12/13`, `2024/12/14`,
    //         `2024/12/15`, `2024/12/16`, `2024/12/17`, `2024/12/18`, `2024/12/19`, `2024/12/20`, `2024/12/21`,
    //         `2024/12/22`, `2024/12/23`, `2024/12/24`, `2024/12/25`, `2024/12/26`, `2024/12/27`, `2024/12/28`,
    //         `2024/12/29`, `2024/12/30`, `2024/12/31`
    //     ];
    //     cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
    //         cy.log(`day_CSV: ${csv}`);
    //         const rows = csv.split('\n');
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
    //             let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
    //             let data = parseInt(split_elements[1].trim());
    //             cy.log(data); // Should log "2950"
    //             expect(rows.length).to.eq(data + 2); // Header and last line count
    //         });
    //     const headers = rows[0].split(',').map(header => header.trim());
    //     expect(headers).to.deep.equal(expectedHeaders_day);
    //     });
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_CO_Smoke_117_week_Verify that Time Translated page functionalities are working fine.`, function() {
    //     pt_co_obj.login_process();

    //     cy.intercept({
    //         method: `GET`,
    //         url: `https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/private/translation-count-list-dl?corpId=ABCD1234567890123453&from=202412&to=202412&view=w`
    //     }).as(`response_week`);

    //     cy.contains(`Reports`).click();
    //     cy.contains(`Times Translated`).click();
    //     //--------------------Export Data-------------------
    //     //-------------------Selecting (Dec 2024 - Dec 2024) from right calender-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
    //     });
    //     //--------------------------------Exporting data switch view is week--------------------------------
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(1).click();
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
    //     cy.wait(`@response_week`, {timeout: 5000}).then((interception) => {
    //         cy.log(`status code: ${interception.response.statusCode}`);
    //         expect(interception.response.statusCode).to.eq(200);            
    //     });
    //     cy.wait(5000);
    //     const expectedHeaders_week = [`IMEI`,`ICCID`, `Device name`, `Group name`, `Product name`, `Times translated (Total for the period)`, `2024 12/1～12/7`, `2024 12/8～12/14`, `2024 12/15～12/21`, `2024 12/22～12/28`, `2024 12/29～12/31`]; // replace with actual headers
    //     cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
    //         cy.log(`week_CSV: ${csv}`);
    //         const rows = csv.split('\n');
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
    //             let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
    //             let data = parseInt(split_elements[1].trim());
    //             cy.log(data); // Should log "2950"
    //             expect(rows.length).to.eq(data + 2); // Header and last line count
    //         });
    //     const headers = rows[0].split(',').map(header => header.trim());
    //     expect(headers).to.deep.equal(expectedHeaders_week);
    //     });
    //     pt_co_obj.logout_process();
    // });

    it(`TC_CO_Smoke_117_month_Verify that Time Translated page functionalities are working fine.`, function() {
        pt_co_obj.login_process();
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
                    cy.log(cell_text);
                    });
                });
            }).then(() => {
                front_data[1] = ``;
                front_data[2] = `""`;
                front_data[3] = `""`;
                front_data.forEach((data, index) => {
                    cy.log(`front_data[${index}]: ${data}`);
                });
            });
    
            cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
                const rows = csv.split(`\n`);
                cy.log(rows);
                const row_Data = rows[i+1].split(`,`).map((data) => data.trim());
                row_Data.forEach((data) => {
                    cy.log(data);
                })
                cy.log(`Row[${i+1}] assertion is completed.`)
                expect(front_data).to.deep.equal(row_Data);
            })
        }  
        pt_co_obj.logout_process();
    });

    // it(`assertion csv row data with frontend displayed data`, function() {
    //     pt_co_obj.login_process();

    //     cy.contains(`Reports`).click();
    //     cy.contains(`Times Translated`).click();
    //     //--------------------Export Data-------------------
    //     //-------------------Selecting (Dec 2024 - Dec 2024) from right calender-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     //--------------------------------Exporting data switch view is month--------------------------------
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(2).click();
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
    //     cy.wait(10000);
        
    //     for(let i = 0; i < 10; i ++) {
    //         const front_data = [];
    //         cy.get(`tr[class='TableBodyContainer_userTableDataRow__1lRro TableBodyContainer_tableDataRow__PDIHN']`).eq(i).then(($row) => {
    //             cy.wrap($row).find('td').each(($cell) => {
    //                 cy.wrap($cell).invoke('text').then((cell_text) => {
    //                 front_data.push(cell_text.trim());
    //                 cy.log(cell_text);
    //                 });
    //             });
    //         }).then(() => {
    //             front_data[1] = ``;
    //             front_data[2] = `""`;
    //             front_data[3] = `""`;
    //             front_data.forEach((data, index) => {
    //                 cy.log(`front_data[${index}]: ${data}`);
    //             });
    //         });
    
    //         cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
    //             const rows = csv.split(`\n`);
    //             cy.log(rows);
    //             const row_Data = rows[i+1].split(`,`).map((data) => data.trim());
    //             row_Data.forEach((data) => {
    //                 cy.log(data);
    //             })
    //             cy.log(`Row[${i+1}]`)
    //             expect(front_data).to.deep.equal(row_Data);
    //         })
    //     }

    //     pt_co_obj.logout_process();
    // });

    // it(`TC_CO_Smoke_117_Verify that Time Translated page functionalities are working fine.`, function() {
    //     pt_co_obj.login_process();
    //     cy.contains(`Reports`).click();
    //     cy.contains(`Times Translated`).click();
    //     //--------------------Export Data-------------------
    //     //-------------------Selecting (Dec 2024 - Dec 2024) from right calender-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     //--------------------------------Exporting data switch view is month--------------------------------
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(2).click();
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
    //     cy.wait(15000);
    //     const expectedHeaders_month = [`IMEI`,`ICCID`, `Device name`, `Group name`, `Product name`, `Times translated (Total for the period)`, `2024/12`]; // replace with actual headers
    //     cy.readFile('cypress/downloads/TranslationCountList.csv').then((csv) => {
    //         cy.log(`month_CSV: ${csv}`);
    //         const rows = csv.split('\n');
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
    //             let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
    //             let data = parseInt(split_elements[1].trim());
    //             cy.log(data); // Should log "2950"
    //             expect(rows.length).to.eq(data + 2); // Header and last line count
    //         });
    //         const headers = rows[0].split(',').map(header => header.trim());
    //         expect(headers).to.deep.equal(expectedHeaders_month);
    //     });
    //     pt_co_obj.logout_process();
    // });

    // it(`rough pagination data calculation and assertion`, () => {
    //     pt_co_obj.login_process();
    //     cy.contains(`Reports`).click();
    //     cy.contains(`Times Translated`).click();
    //     //--------------------Export Data-------------------
    //     //-------------------Selecting (Dec 2024 - Dec 2024) from right calender-------------------
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //     cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //     cy.get(`button[class='applyButton']`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //         const date_text = element.text();
    //         expect(date_text).to.eq(`Dec 2024 - Dec 2024`);
    //     });

    //     // cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss52 css-1l1167e']`).click();
    //     // cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div[class='MuiButtonBase-root MuiListItem-root MuiListItem-gutters MuiListItem-padding MuiListItem-button css-68bsr8']`).eq(2).click();
    //     // cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium jss276 css-11f64i4']`).click();
        
    //     cy.wait(3000);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 pagination-page-info css-f9zdqc']`).invoke('text').then((elements) => {
    //         let split_elements = elements.split('/');  // Splits into ["1 - 100", "2950"]
    //         let data = parseInt(split_elements[1].trim());
    //         cy.log(data); // Should log "2950"
    //     });
    // })
});