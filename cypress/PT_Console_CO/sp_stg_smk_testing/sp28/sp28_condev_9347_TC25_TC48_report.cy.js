// Cypress> npx cypress run --spec "cypress/PT_Console_CO/smoke_sprint_testing/sp28/sp28_condev_9347.cy.js" --browser chrome --reporter cypress-mochawesome-reporter                 

/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./pod.js";

describe(`SP28 CONDEV-9347`, function() {

    it(`TC_25_Verify that after selecting Japanese as ventana language, 
        'SIM Expiration Date' text is translated to required Japanese text in Device Details screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
        var index_num;
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).each((elements, index) => {
            cy.log(`elements.text() ${index}: ${elements.text()}`);
            if(elements.text() === `SIM有効期限`) {
                index_num = index;
            }
        }).then(() => {
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`be.visible`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).then(($ele) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $ele[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);  
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`contain`, `SIM有効期限`);
        });
        pt_co_obj.logout_process();
    });

    it(`TC_26_Verify that, after selecting Japanese as the Ventana Language, 
        English text 'Create Group' is converted in Japanese language according to the spec in Group List screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`button[id='addGroupButton']`).should(`be.visible`);
        cy.get(`button[id='addGroupButton']`).then(($el) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $el[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`button[id='addGroupButton']`).should(`contain`, `グループ管理`); // Check the Japanese language
        pt_co_obj.logout_process();
    });

    it(`TC_27_Verify that, after selecting Japanese as the Ventana Language, 
        English text 'Create Group' is converted in Japanese language according to the spec in Group List screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`div[class='MuiListItemIcon-root jss137 css-bo7qa5']`).trigger(`mouseover`); // Hover on create group + icon
        cy.get('.MuiTooltip-tooltip').should(`be.visible`);
        cy.get('.MuiTooltip-tooltip').then(($el) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $el[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get('.MuiTooltip-tooltip').should(`contain`, `グループ管理`); // Check the Japanese language
        pt_co_obj.logout_process();
    });

    it(`TC_28_Verify that, after selecting Japanese as the Ventana Language, 
        English text 'Create Group' is converted in Japanese language according to the spec in Create Group screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`button[id='addGroupButton']`).click(); // Click the create group button
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).then(($el) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $el[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).should(`contain`, `グループ管理`); // Check the Japanese language of header
        
        for(let i =0; i < 2; i ++) {
            cy.get(`button[id='manageGroupButton']`).eq(i).should(`be.visible`);
            cy.get(`button[id='manageGroupButton']`).eq(i).then(($el) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $el[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`button[id='manageGroupButton']`).eq(i).should(`contain`, `グループ管理`); // Check the Japanese language create group button
        }
        pt_co_obj.logout_process();
    });

    it(`TC_29_Verify that, after selecting Japanese as the Ventana Language, 
        English text 'Status of Remote Settings' is converted in Japanese language according to the spec in Group List screen`, function() {
            pt_co_obj.login_process();
            cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
            cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
            .eq(0).click(); // Click Device Manager
            cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
            cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(3).scrollIntoView().should(`be.visible`);
            cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(3).then(($el) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $el[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(3).should(`contain`, `リモート設定`); // Check the Japanese language
            pt_co_obj.logout_process();
    });

    it(`TC_30_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Wifi Setting' is converted into Japanese according to the spec in Group List screen`, function() {
        cy.log(`This test case is manually tested and updated in the report.`)
    });

    it(`TC_31_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Manage Group' is converted into Japanese according to the spec in Group Details screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`TG1`); // Check group name
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
        cy.get(`button[id='manageGroupButton']`).should(`be.visible`);
        cy.get(`button[id='manageGroupButton']`).then(($el) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $el[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`button[id='manageGroupButton']`).should(`contain`, `グループ管理`); // Check the Japanese language
        pt_co_obj.logout_process();
    });

    it(`TC_32_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Manage Group' is converted into Japanese according to the spec in Group Details screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
        for(let i =0; i < 2; i++) {
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).eq(i).should(`be.visible`);
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).eq(i).then(($el) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $el[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).eq(i).should(`contain`, `グループ管理`); // Check the Japanese language
        }
        pt_co_obj.logout_process();
    });

    it(`TC_33_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Manage Group' is converted into Japanese according to the spec in Create Group screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`button[id='addGroupButton']`).click(); // click on create group
        for(let i =0; i < 2; i++) {
            cy.get(`button[id='manageGroupButton']`).eq(i).should(`be.visible`);
            cy.get(`button[id='manageGroupButton']`).eq(i).then(($el) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $el[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`button[id='manageGroupButton']`).eq(i).should(`contain`, `グループ管理`); // Check the Japanese language
        }
        pt_co_obj.logout_process();
    });

    it(`TC_34_Verify that, after selecting Japanese as the Ventana Language, 
        English text 'Ungrouped Devices' is converted in Japanese language according to the spec in Manage Group modal`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
        cy.get(`button[id='manageGroupButton']`).eq(0).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss521 css-f9zdqc']`).should(`be.visible`);
        cy.get('.css-1rzdnss > .jss519 > .manage-group-device-left > .jss520 > .MuiTypography-root').then(($el) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $el[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get('.css-1rzdnss > .jss519 > .manage-group-device-left > .jss520 > .MuiTypography-root').should(`contain`, `グループに追加可能な端末`); // Check the Japanese language
        cy.get('.jss511 > .MuiTypography-root').click(); // cancel button
        pt_co_obj.logout_process();
    });

    it(`TC_35_Verify that, after selecting Japanese as the Ventana Language, 
        English text 'Group Devices' is converted in Japanese language according to the spec Manage Group modal`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
        .eq(0).click(); // Click Device Manager
        cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
        cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
        cy.get(`button[id='manageGroupButton']`).eq(0).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss521 css-f9zdqc']`).should(`be.visible`);
        cy.get('.css-1rzdnss > .jss519 > .manage-group-device-right > .jss520 > .MuiTypography-root').then(($el) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $el[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get('.css-1rzdnss > .jss519 > .manage-group-device-right > .jss520 > .MuiTypography-root').should(`contain`, `このグループに追加済の端末`); // Check the Japanese language
        cy.get('.jss511 > .MuiTypography-root').click(); // cancel button
        pt_co_obj.logout_process();
    });

    it(`TC_36_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Use frequencies' is converted into Japanese according to the spec In Translation From screen`, function() {
            pt_co_obj.login_process();
            cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
            cy.get(':nth-child(3) > .css-1oo3t2n').click();
            cy.get('.MuiList-root > :nth-child(2) > .MuiButtonBase-root > .MuiListItemText-root').click();
            //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
            cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
            cy.get(`button[class='applyButton']`).click();
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
                const date_text = element.text();
                expect(date_text).to.eq(`2024年12月 - 2024年12月`);
            });
            cy.wait(2000);
            cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).scrollIntoView({ easing: 'linear', duration: 1000 }).should(`be.visible`);
            cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).then(($ele) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $ele[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);  
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).should(`contain`, `利用回数（期間内合計）`);
            pt_co_obj.logout_process();
        });

    it(`TC_37_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Use frequencies' is converted into Japanese according to the spec in Translation To screen`, function() {
            pt_co_obj.login_process();
            cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
            cy.get(':nth-child(3) > .css-1oo3t2n').click();
            cy.get('.MuiList-root > :nth-child(3) > .MuiButtonBase-root > .MuiListItemText-root').click();
            //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
            cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
            cy.get(`button[class='applyButton']`).click();
            cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
                const date_text = element.text();
                expect(date_text).to.eq(`2024年12月 - 2024年12月`);
            });
            cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).scrollIntoView({ easing: 'linear', duration: 500 }).should(`be.visible`);
            cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).then(($ele) => {
                const viewportHeight = 768;
                const viewportWidth = 1366;
                const rect = $ele[0].getBoundingClientRect();
                expect(rect.top).to.be.at.least(0);
                expect(rect.bottom).to.be.lessThan(viewportHeight);  
                expect(rect.left).to.be.at.least(0);
                expect(rect.right).to.be.lessThan(viewportWidth);
            });
            cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).should(`contain`, `利用回数（期間内合計）`);
            pt_co_obj.logout_process();
    });

    it(`TC_38_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Total Users' is converted into Japanese according to the spec in User List screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();

        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).scrollIntoView().should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).should(`contain`, `ユーザー一覧`);
        pt_co_obj.logout_process();
    });

    it(`TC_39_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Search by Username / Email / Role' is converted into Japanese according to the spec in User List screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();

        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).scrollIntoView().should(`be.visible`);
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).should(`have.attr`, `placeholder`, `ユーザー名／メールアドレス／権限で検索`);
        pt_co_obj.logout_process();
    });

    it(`TC_40_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Name' is converted into Japanese according to the spec in User Details screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();
        cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Tanvir`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`contain`, `名前`);
        pt_co_obj.logout_process();
    });

    it(`TC_41_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Name' is converted into Japanese according to the spec in User Details screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`contain`, `名前`);
        pt_co_obj.logout_process();
    });


    it(`TC_42_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Email' is converted into Japanese according to the spec In Corporate Profile screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.visit(`https://cw-console.us.qa.pocketalk.com/corporateprofile`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss352 css-f9zdqc']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss352 css-f9zdqc']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).should(`contain`, `メールアドレス`);
        pt_co_obj.logout_process();
    });

    it(`TC_43_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Email Address' is converted into Japanese according to the spec in User Details screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();
        cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Tanvir`).click();
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-18sh3n0']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-18sh3n0']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-18sh3n0']`).should(`contain`, `メールアドレス`);
        pt_co_obj.logout_process();
    });

    it(`TC_44_Verify that, after selecting Japanese as the Ventana Language, 
        the English text 'Email Address' is converted into Japanese according to the spec Personal Profile screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).should(`contain`, `メールアドレス`);
        pt_co_obj.logout_process();
    });

    it(`TC_45_Verify that the English text 'Announcements' is converted into 
        Japanese according to the spec after the system language is changed to Japanese in Notification Modal`, function() {
        pt_co_obj.login_process_us_enisha();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(0).click(); // Notification button is clicked
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss102 css-o77gyg']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss102 css-o77gyg']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss102 css-o77gyg']`).should(`contain`, `アナウンス`);
        pt_co_obj.logout_process();
    });

    it(`TC_46_Verify that the English text 'No Announcement' is converted into 
        Japanese according to the spec after the system language is changed to Japanese in Notification Modal`, function() {
        pt_co_obj.login_process_us_enisha();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(0).click(); // Notification button is clicked
        cy.wait(5000);
        cy.get('.jss100 > :nth-child(2)').click(); // Announcement tab is clicked
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss113 css-f9zdqc']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss113 css-f9zdqc']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss113 css-f9zdqc']`).should(`contain`, `アナウンスはありません`);
        pt_co_obj.logout_process();
    });

    it(`TC_47_Verify that the English text 'No Announcements Available Now' is converted into 
        Japanese according to the spec after the system language is changed to Japanese in Notification Modal`, function() {
        pt_co_obj.login_process_us_enisha();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(0).click(); // Notification button is clicked
        cy.wait(5000);
        cy.get('.jss100 > :nth-child(2)').click(); // Announcement tab is clicked
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss114 css-f9zdqc']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss114 css-f9zdqc']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss114 css-f9zdqc']`).should(`contain`, `閲覧可能なアナウンスはありません`);
        pt_co_obj.logout_process();
    });

    it(`TC_48_Verify that 'Record Translation History' text is translated into 
        Japanese based on the system language change in Security Settings screen`, function() {
        pt_co_obj.login_process();
        cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click(); // Settings button is clicked
        cy.get(':nth-child(1) > :nth-child(3) > .MuiButtonBase-root').click(); //Security screen
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss397 css-f9zdqc']`).should(`be.visible`);
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss397 css-f9zdqc']`).then(($ele) => {
            const viewportHeight = 768;
            const viewportWidth = 1366;
            const rect = $ele[0].getBoundingClientRect();
            expect(rect.top).to.be.at.least(0);
            expect(rect.bottom).to.be.lessThan(viewportHeight);  
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.lessThan(viewportWidth);
        });
        cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss397 css-f9zdqc']`).should(`contain`, `アナリティクスに翻訳履歴を保存`);
        pt_co_obj.logout_process();
    });
});