// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./stg_pod.js";

describe(`STG Testing of SP37, smoke_sanity TC CO BO v12 STG (https://docs.google.com/spreadsheets/d/1UTi_0RIpsJ0TPzLDfQQY1aEpk7ZTnRRzubS2vBNFwB0/edit?gid=561936550#gid=561936550)`, function() {
    
    it(`TC_CO_Smoke_9_Verify that Dashboard page "Total Devices Registered" information is showing correctly.`, function() {
        pt_co_obj.login_process();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.intercept(
            'GET',
            'https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-device-info'
        ).as('getDeviceCount');
        cy.wait('@getDeviceCount').then((interception) => {
            const responseBody = interception.response.body;
            const deviceInfo_api = responseBody.details.totalDeviceCount;
            cy.log(`Intercept value ${deviceInfo_api}`);
            cy.wait(1000);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(0).then((deviceInfo_web) => {
            const deviceInfoText = deviceInfo_web.text();
            const deviceInfoValue = deviceInfoText.replace(/,/g, '');
            cy.log(`Trim value ${deviceInfoValue}`);
            expect(parseInt(deviceInfoValue)).to.equal(deviceInfo_api);
            });
        });
        pt_co_obj.logout_process();
    });
    
    it(`TC_CO_Smoke_10_Verify that Dashboard page "Total Translation" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('All').click();
        cy.wait(pt_co_obj.wait_time3());
        //cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).should('have.text', '5,582,281');
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_11_Verify that Dashboard page "Total Translation" information is showing correctly for "Previous Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('Previous Week').click();
        cy.wait(pt_co_obj.wait_time3());
        //cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).should('have.text', '65');
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_12_Verify that Dashboard page "Total Translation" information is showing correctly for "This Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('This Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_13_Verify that Dashboard page "Total Translation" information is showing correctly for "Previous Month" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('Previous Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_14_Verify that Dashboard page Total Translation information is showing correctly for "This Month" .`, function() {
        pt_co_obj.login_process();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_15_Verify that Dashboard page "Total Translation" information is showing correctly for "Previous Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('Previous Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });
    
    it(`TC_CO_Smoke_16_Verify that Dashboard page "Total Translation" information is showing correctly for "This Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('This Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_16_Verify that Dashboard page "Total Translation" information is showing correctly for "This Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-total-translation-info?**`)
            .as(`getTotalTranslationInfo`);
        cy.contains('This Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTotalTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const totalTranslation_api = responseBody.details.totalTranslations;
            cy.log(totalTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(totalTranslationValue).to.eq(totalTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_17_Verify that Dashboard page "Average translation" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('All').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_18_Verify that Dashboard page "Average translation" information is showing correctly for "Previous Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_19_Verify that Dashboard page "Average translation" information is showing correctly for "This Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getAvgTranslationInfo`);
        cy.contains('This Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getAvgTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_20_Verify that Dashboard page "Average translation" information is showing correctly for "Previous Month" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_21_Verify that Dashboard page "Average translation" information is showing correctly for "This Month" .`, function() {
        pt_co_obj.login_process();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_22_Verify that Dashboard page "Average translation" information is showing correctly for "Previous Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_23_Verify that Dashboard page "Average translation" information is showing correctly for "This Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-average-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            const avgTranslation_api = responseBody.details.averageTranslation;
            cy.log(avgTranslation_api);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(2).then((avgTranslation_web) => {
                const avgTranslationText = avgTranslation_web.text();
                const avgTranslationValue = avgTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${avgTranslationValue}`);
                expect(avgTranslationValue).to.eq(avgTranslation_api);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_24_Verify that Dashboard page "Number of Translation" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process();
        cy.contains('All').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1gjau7t']`).should('have.text', 'This chart is not available for this view option');
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_25_Verify that Dashboard page "Number of Translation" information is showing correctly for "Previous Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-no-of-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            var sum = 0;
            for (let i = 0; i < responseBody.details.noOfTranslations.length; i++) {
                cy.log(`${responseBody.details.noOfTranslations[i].dateTime}: ${responseBody.details.noOfTranslations[i].totalTranslation}`);
                sum += parseInt(responseBody.details.noOfTranslations[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_26_Verify that Dashboard page "Number of Translation" information is showing correctly for "This Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-no-of-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            var sum = 0;
            for (let i = 0; i < responseBody.details.noOfTranslations.length; i++) {
                cy.log(`${responseBody.details.noOfTranslations[i].dateTime}: ${responseBody.details.noOfTranslations[i].totalTranslation}`);
                sum += parseInt(responseBody.details.noOfTranslations[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_27_Verify that Dashboard page "Number of Translation" information is showing correctly for "Previous Month" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-no-of-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;
            var sum = 0;
            for (let i = 0; i < responseBody.details.noOfTranslations.length; i++) {
                cy.log(`${responseBody.details.noOfTranslations[i].dateTime}: ${responseBody.details.noOfTranslations[i].totalTranslation}`);
                sum += parseInt(responseBody.details.noOfTranslations[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });
});