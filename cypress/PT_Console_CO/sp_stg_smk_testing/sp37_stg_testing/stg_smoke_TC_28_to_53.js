// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./stg_pod.js";

describe(`STG Testing of SP37, smoke_sanity TC CO BO v12 STG (https://docs.google.com/spreadsheets/d/1UTi_0RIpsJ0TPzLDfQQY1aEpk7ZTnRRzubS2vBNFwB0/edit?gid=561936550#gid=561936550)`, function() {
    
    it(`TC_CO_Smoke_28_Verify that Dashboard page "Number of Translation" information is showing correctly for "This Month" .`, function() {
        pt_co_obj.login_process();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-no-of-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Month').click();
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
                //cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_29_Verify that Dashboard page "Number of Translation" information is showing correctly for "Previous Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-no-of-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Year').click();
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

    it(`TC_CO_Smoke_30_Verify that Dashboard page "Number of Translation" information is showing correctly for "This Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-no-of-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Year').click();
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

    it(`TC_CO_Smoke_31_Verify that Dashboard page "Languages Used for Translation From" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('All').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting each web language and translated elements with API response data
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div[class='jss381 dash-chart-row-col MuiBox-root css-tr0r3x']`).eq(0).find(`div[class='MuiBox-root css-x3vct0']`).eq(i).then((lang_data) => {
                    cy.log(`Lang_data: ${lang_data.text()}`);
                    expect(lang_data.text()).to.include(responseBody.details.translationCounts[i].language);
                    expect(lang_data.text()).to.include(responseBody.details.translationCounts[i].totalTranslation);
                })
            }

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_32_Verify that Dashboard page "Languages Used for Translation From" information is showing correctly for "Previous Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting each web language and translated elements with API response data
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div.jss381.dash-chart-row-col.MuiBox-root.css-tr0r3x`).eq(0).find(`div.MuiBox-root.css-x3vct0`).eq(i).invoke('text').then((langText) => {
                        const { language, totalTranslation } = responseBody.details.translationCounts[i];
                        expect(langText).to.include(language);
                        expect(langText).to.include(String(totalTranslation));
                    });
            }

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_33_Verify that Dashboard page "Languages Used for Translation From" information is showing correctly for "This Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_34_Verify that Dashboard page "Languages Used for Translation From" information is showing correctly for "Previous Month" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_35_Verify that Dashboard page "Languages Used for Translation From" information is showing correctly for "This Month" .`, function() {
        pt_co_obj.login_process();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_36_Verify that Dashboard page "Languages Used for Translation From" information is showing correctly for "Previous Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_37_Verify that Dashboard page "Languages Used for Translation From"information is showing correctly for "This Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-from-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_38_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "All" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_39_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "Previous Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

            // Asserting total translation value
            var sum = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                cy.log(`Trim value ${totalTranslationValue}`);
                expect(parseInt(totalTranslationValue)).to.eq(sum);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_40_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "This Week" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Week').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

           // Asserting each web language and translated elements with API response data
           var sum_front = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div[class='jss381 dash-chart-row-col MuiBox-root css-tr0r3x']`).eq(1).find(`div[class='MuiBox-root css-x3vct0']`).eq(i).then((lang_data) => {
                    //cy.log(`Lang_data: ${lang_data.text()}`);
                    // Separate numeric data from lang_data.text()
                    const langText = lang_data.text();
                    // Extract the text part (language name) by removing numbers and commas
                    const textPart = langText.replace(/\d[\d,]*/g, '').trim();
                    const numericValue = langText.match(/\d[\d,]*/g)?.[0] || '';
                    //cy.log(`Extracted numeric value: ${numericValue}`);
                    expect(textPart).to.include(responseBody.details.translationCounts[i].language);
                    expect(parseInt(numericValue)).to.eq(responseBody.details.translationCounts[i].totalTranslation);
                    sum_front += parseInt(numericValue);
                })
            }

            // Asserting total translation value
            var sum_back = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum_back += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum_back}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                expect(parseInt(totalTranslationValue)).to.eq(sum_back);
                expect(parseInt(totalTranslationValue)).to.eq(sum_front);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_41_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "Previous Month" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

           // Asserting each web language and translated elements with API response data
           var sum_front = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div[class='jss381 dash-chart-row-col MuiBox-root css-tr0r3x']`).eq(1).find(`div[class='MuiBox-root css-x3vct0']`).eq(i).then((lang_data) => {
                    //cy.log(`Lang_data: ${lang_data.text()}`);
                    // Separate numeric data from lang_data.text()
                    const langText = lang_data.text();
                    // Extract the text part (language name) by removing numbers and commas
                    const textPart = langText.replace(/\d[\d,]*/g, '').trim();
                    const numericValue = langText.match(/\d[\d,]*/g)?.[0] || '';
                    //cy.log(`Extracted numeric value: ${numericValue}`);
                    expect(textPart).to.include(responseBody.details.translationCounts[i].language);
                    expect(parseInt(numericValue)).to.eq(responseBody.details.translationCounts[i].totalTranslation);
                    sum_front += parseInt(numericValue);
                })
            }

            // Asserting total translation value
            var sum_back = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum_back += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum_back}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                expect(parseInt(totalTranslationValue)).to.eq(sum_back);
                expect(parseInt(totalTranslationValue)).to.eq(sum_front);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_42_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "This Month" .`, function() {
        pt_co_obj.login_process();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Month').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

           // Asserting each web language and translated elements with API response data
           var sum_front = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div[class='jss381 dash-chart-row-col MuiBox-root css-tr0r3x']`).eq(1).find(`div[class='MuiBox-root css-x3vct0']`).eq(i).then((lang_data) => {
                    //cy.log(`Lang_data: ${lang_data.text()}`);
                    // Separate numeric data from lang_data.text()
                    const langText = lang_data.text();
                    // Extract the text part (language name) by removing numbers and commas
                    const textPart = langText.replace(/\d[\d,]*/g, '').trim();
                    const numericValue = langText.match(/\d[\d,]*/g)?.[0] || '';
                    //cy.log(`Extracted numeric value: ${numericValue}`);
                    expect(textPart).to.include(responseBody.details.translationCounts[i].language);
                    expect(parseInt(numericValue)).to.eq(responseBody.details.translationCounts[i].totalTranslation);
                    sum_front += parseInt(numericValue);
                })
            }

            // Asserting total translation value
            var sum_back = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum_back += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum_back}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                expect(parseInt(totalTranslationValue)).to.eq(sum_back);
                expect(parseInt(totalTranslationValue)).to.eq(sum_front);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_43_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "Previous Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('Previous Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

           // Asserting each web language and translated elements with API response data
           var sum_front = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div[class='jss381 dash-chart-row-col MuiBox-root css-tr0r3x']`).eq(1).find(`div[class='MuiBox-root css-x3vct0']`).eq(i).then((lang_data) => {
                    //cy.log(`Lang_data: ${lang_data.text()}`);
                    // Separate numeric data from lang_data.text()
                    const langText = lang_data.text();
                    // Extract the text part (language name) by removing numbers and commas
                    const textPart = langText.replace(/\d[\d,]*/g, '').trim();
                    const numericValue = langText.match(/\d[\d,]*/g)?.[0] || '';
                    //cy.log(`Extracted numeric value: ${numericValue}`);
                    expect(textPart).to.include(responseBody.details.translationCounts[i].language);
                    expect(parseInt(numericValue)).to.eq(responseBody.details.translationCounts[i].totalTranslation);
                    sum_front += parseInt(numericValue);
                })
            }

            // Asserting total translation value
            var sum_back = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum_back += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum_back}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                expect(parseInt(totalTranslationValue)).to.eq(sum_back);
                expect(parseInt(totalTranslationValue)).to.eq(sum_front);
            })
        })
        pt_co_obj.logout_process();
    });

    it(`TC_CO_Smoke_44_Verify that Dashboard page "Languages Used for Translation To" information is showing correctly for "This Year" .`, function() {
        pt_co_obj.login_process();
        cy.intercept(`GET`,`https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/dashboard-to-lang-translation-info?**`)
            .as(`getTranslationInfo`);
        cy.contains('This Year').click();
        cy.wait(pt_co_obj.wait_time3());
        cy.wait(`@getTranslationInfo`).then((interception) => {
            const responseBody = interception.response.body;

           // Asserting each web language and translated elements with API response data
           var sum_front = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                cy.get(`div[class='jss381 dash-chart-row-col MuiBox-root css-tr0r3x']`).eq(1).find(`div[class='MuiBox-root css-x3vct0']`).eq(i).then((lang_data) => {
                    //cy.log(`Lang_data: ${lang_data.text()}`);
                    // Separate numeric data from lang_data.text()
                    const langText = lang_data.text();
                    // Extract the text part (language name) by removing numbers and commas
                    const textPart = langText.replace(/\d[\d,]*/g, '').trim();
                    const numericValue = langText.match(/\d[\d,]*/g)?.[0] || '';
                    //cy.log(`Extracted numeric value: ${numericValue}`);
                    expect(textPart).to.include(responseBody.details.translationCounts[i].language);
                    expect(parseInt(numericValue)).to.eq(responseBody.details.translationCounts[i].totalTranslation);
                    sum_front += parseInt(numericValue);
                })
            }

            // Asserting total translation value
            var sum_back = 0;
            for (let i = 0; i < responseBody.details.translationCounts.length; i++) {
                cy.log(`${responseBody.details.translationCounts[i].language}: ${responseBody.details.translationCounts[i].totalTranslation}`);
                sum_back += parseInt(responseBody.details.translationCounts[i].totalTranslation);
            }
            cy.log(`totalTranslation ${sum_back}`);

            // Asserting total translation value
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-hr4ngw']`).eq(1).then((totalTranslation_web) => {
                const totalTranslationText = totalTranslation_web.text();
                const totalTranslationValue = totalTranslationText.replace(/,/g, '');
                expect(parseInt(totalTranslationValue)).to.eq(sum_back);
                expect(parseInt(totalTranslationValue)).to.eq(sum_front);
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
            cy.log(`Group_count: ${group_count}`);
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
            cy.log(`[${index}]: ${row_info.text()}`);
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
            cy.log(`[${index}]: ${row_info.text()}`);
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
            cy.log(`[${index}]: ${row_info.text()}`);
            group_count = index + 1;
        }).then(() => {
            cy.log(`Group_count: ${group_count}`);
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
                    cy.log(`feature limit: ${feature_limit.text()}`);
                    if(feature_limit.text() === `Business Mode` || feature_limit.text() === `Business Mode With Camera` ) {
                       cy.contains(`Cancel`).click(); // click cancel button
                    } else {
                        cy.log(`feature limit: ${feature_limit.text()}`);
                        cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(3).click();
                        cy.wait(2000);
                        cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`Business Mode With Camera`).click();
                        cy.log(`Feature Limit: ${feature_limit.text()}`);
                        cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
                    }
                });
             }
        });
        cy.wait(3000);
        cy.contains('Dashboard').click({ force: true }); // Click on Dashboard button
        // cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`be.visible`);
        // cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).then(($el) => {
        //     const viewportHeight = 768;
        //     const viewportWidth = 1366;
        //     const rect = $el[0].getBoundingClientRect();
        //     expect(rect.top).to.be.at.least(0);
        //     expect(rect.bottom).to.be.lessThan(viewportHeight);
        //     expect(rect.left).to.be.at.least(0);
        //     expect(rect.right).to.be.lessThan(viewportWidth);
        // });
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(1).scrollIntoView().should(`contain`, `All Set`); // Scroll and check Feature Limit is All Set
        pt_co_obj.logout_process();

        // PARTIALLY SET
        pt_co_obj.login_process_r();
        cy.contains('Device Manager').click();
        cy.contains('Groups').click(); // Click Groups
        var group_count = 0;
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
            cy.log(`[${index}]: ${row_info.text()}`);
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
        cy.get(`div[class='res-remote-bar-col MuiBox-root css-17k8n4g']`).eq(1).scrollIntoView().should(`contain`, `Partially Set`); // Scroll and check Feature Limit is Partially Set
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

    it(`TC_CO_Smoke_53_Verify that Total Devices number is showing correct in Device List page`, function() {
        pt_co_obj.login_process();
        cy.intercept('GET', `https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=100&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId=`)
        .as('getDevicesCount');
        cy.contains('Device Manager').click();
        cy.contains('Devices').click(); // Click Device List
        cy.wait('@getDevicesCount').then((interception) => {
            const responseBody = interception.response.body;
            const totalDevicesCount = responseBody.details.totalDeviceCount;
            cy.log(`Total Devices Count: ${totalDevicesCount}`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).eq(0).then((totalDevices_web) => {
                const totalDevicesText = totalDevices_web.text();
                const numericValue = totalDevicesText.replace(/[^\d]/g, '');
                expect(parseInt(numericValue)).to.eq(totalDevicesCount);
            });
        })

        pt_co_obj.logout_process();
    });

    // it(`TC_CO_Smoke_53_Verify that Total Devices number is showing correct in Device List page`, function() {
    //     pt_co_obj.login_process();

    //     // Define devicecount in the outer scope
    //     let devicecount;

    //     // Intercept the API request to get device list
    //     cy.request({
    //         method: 'GET',
    //         url: 'https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=200&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId=',
    //         headers: {
    //             'accept': 'application/json, text/plain, */*',
    //             'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
    //             // Replace the tokens below with valid tokens if needed
    //             'auth0-authorization': pt_co_obj.auth0_authorization(),
    //             'console-authorization': pt_co_obj.console_authorization(),
    //             'x-xsrf-token': '7658919f-7869-44ad-bd2b-74d73ec56515'
    //         }
    //     }).then((response) => {
    //         expect(response.status).to.eq(200);
    //         cy.log('API Response:', JSON.stringify(response.body));
    //         // Example: check totalDeviceCount exists4
    //         devicecount = response.body.details.devices.length;
    //         cy.log(`API device count ${devicecount}`);
    //         expect(response.body.details).to.have.property('totalDeviceCount');
    //     });
        
    //     // Navigate to Device List and verify the total devices count
    //     cy.contains('Device Manager').click();
    //     cy.contains('Devices').click(); // Click Device List
    //     cy.wait(2000);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).eq(0).then((totalDevices_web) => {
    //         const totalDevicesText = totalDevices_web.text();
    //         cy.log(`Web text ${totalDevicesText}`);
    //         const numericValue = totalDevicesText.replace(/[^\d]/g, '');
    //         cy.log(`Web count ${parseInt(numericValue)}`);
    //         expect(parseInt(numericValue)).to.eq(devicecount);
    //     });
    //     pt_co_obj.logout_process();
    // });
});