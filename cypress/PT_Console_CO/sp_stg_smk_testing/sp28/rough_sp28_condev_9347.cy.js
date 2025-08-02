/// <reference types="cypress" />

import { pt_co_obj, screenshot_obj } from "./pod.js";

describe(`SP28 CONDEV-9347`, function() {
    // it(`TC_1_Verify that, Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Max number of character for Name is 256.' is converted into Japanese according to the spec in Perdonal Profile.`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).click(); // Clicking drop-down item
    //     cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div`).eq(0).click(); // Click Perdonal Profile
    //     cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`); // Personal Profile link
    //     //cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).click(); // Click Language drop-down
    //     //cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`Japanese`).click(); // Select Japanes language
    //     //cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium jss328 css-18a3hn3']`).click(); // Save
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`); // Reloading Personal Profile link
    //     cy.get(`div[class='MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary MuiInputBase-fullWidth MuiInputBase-formControl MuiInputBase-adornedEnd css-u7kgvd']`)
    //         .type(`sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss`)
    //     cy.get(`div[class='jss286 MuiBox-root css-0']`).scrollIntoView();
    //     cy.get(`div[class='jss286 MuiBox-root css-0'] p`).should(`be.visible`);
    //     cy.get(`div[class='jss286 MuiBox-root css-0'] p`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`div[class='jss286 MuiBox-root css-0'] p`).should(`contain`, `名前の最大文字数は256文字です`); // Assert the tooltip content
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_2_Verify that, Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Max number of character for name is 256.' is converted into Japanese according to the spec in Add_User`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click(); // Click on settings button
    //     cy.get(`button[id='addGroupButton']`).click(); // Click on Add User button
    //     cy.get(`input[name='userName']`).type(`sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss`); // Input data more than 256 characters
    //     cy.get(`div[class='jss247 MuiBox-root css-10og8mk']`).should(`be.visible`);
    //     cy.get(`div[class='jss247 MuiBox-root css-10og8mk']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`div[class='jss247 MuiBox-root css-10og8mk']`).should(`contain`, `名前の最大文字数は256文字です`); // Assert the tooltip content
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium jss76 css-18a3hn3']`).click(); // back
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_3_Verify that, after selecting Japanese as the Ventana Language, 
    //     English tooltip text 'Edit Name' is converted in Japanese language according to the spec in Group Details screen.`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(1).should(`contain`,`10K Group Rifat`); // Check group name
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(1).contains(`10K Group Rifat`).click(); // Click on the group name
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium jss177 css-f0xesf']`)
    //         .trigger('mouseover'); // Mouseover the edit button
    //     cy.get(`.MuiTooltip-tooltip`).should(`be.visible`);
    //         cy.get(`.MuiTooltip-tooltip`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get('.MuiTooltip-tooltip').should(`contain`, `名前編集`); // Check the Japanese language
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_4_Verify that after selecting Japanese as ventana language, 
    //     'Edit Name'  hover text is translated to required Japanese text in Device Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).should(`contain`, `746189978025895`); // Assert IMEI 746189978025895
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
    //     cy.get(`button[id='editButton']`).trigger('mouseover');
    //     cy.get(`.MuiTooltip-tooltip`).should(`be.visible`);
    //         cy.get(`.MuiTooltip-tooltip`).should(`be.visible`);
    //         cy.get(`.MuiTooltip-tooltip`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get('.MuiTooltip-tooltip').should(`contain`, `名前編集`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_5_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Create Group' is converted in Japanese language according to the spec in Group List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`button[id='addGroupButton']`).should(`be.visible`);
    //     cy.get(`button[id='addGroupButton']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium css-yjr1rc']`).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`グループ管理`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_6_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Total Devices Registered' is converted in Japanese language according to the spec in Dashboard screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss374 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss374 css-f9zdqc']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss374 css-f9zdqc']`).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`登録端末総数`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_7_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'SIM Expired' is converted in Japanese language according to the spec in Dashboard screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-fg5dmh']`).eq(2).scrollIntoView().should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-fg5dmh']`).eq(2).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-fg5dmh']`).eq(2).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`SIM有効期限切れ端末`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    
    // it(`TC_8_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'No Devices' is converted in Japanese language according to the spec in Dashboard screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-wv5zqs']`).eq(1).scrollIntoView().should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-wv5zqs']`).eq(1).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-wv5zqs']`).eq(1).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`SIM有効期限切れの端末がありません`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_12_Verify that after selecting Japanese as ventana language, 
    //     'Devices' text is translated to required Japanese text in Device List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 MuiTypography-noWrap jss17 css-1vm9m1a']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 MuiTypography-noWrap jss17 css-1vm9m1a']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 MuiTypography-noWrap jss17 css-1vm9m1a']`).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`端末`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_14_Verify that after selecting Japanese as ventana language, 
    //     'No Device Available' text is translated to required Japanese text in Device List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).type(`123123123242312312312`); // Type invalid IMEI
    //     cy.wait(2000);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`このグループに追加された端末はありません`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_13_Verify that after selecting Japanese as ventana language, 
    //     'No Device Available' text is translated to required Japanese text in Device List screen`, function() {
    //     pt_co_obj.login_process_us_enisha();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.wait(2000);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss191 css-f9zdqc']`).invoke(`text`).then((element) => {
    //         cy.log(element);
    //         expect(element).to.be.eq(`このグループに追加された端末はありません`);
    //     })
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_15_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'No Device Available' is converted in Japanese language according to the spec in Manage Group modal`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).contains(`グループ管理`).click(); // Click Manage Group button
    //     cy.get('.manage-group-device-right > .MuiList-root > .manage-group-device-no-device > .jss531 > .jss532 > .MuiTypography-root').should(`be.visible`);
    //     cy.get('.manage-group-device-right > .MuiList-root > .manage-group-device-no-device > .jss531 > .jss532 > .MuiTypography-root').then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get('.manage-group-device-right > .MuiList-root > .manage-group-device-no-device > .jss531 > .jss532 > .MuiTypography-root').should(`contain`, `このグループに追加された端末がありません`); // Check the Japanese language
    //     cy.get('.jss511').click(); // Click on cancel button
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_16_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Device Number (IMEI)' is converted in Japanese language according to the spec in Group Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`TG1`); // Check group name
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`TG1`).click(); // Click on the group name
    //     cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(0).should(`be.visible`);
    //     cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(0).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(0).should(`contain`, `IMEI2 / IMEI(内蔵)`); // Check the Japanese language
    //     pt_co_obj.logout_process();
    // });

    
    // it(`TC_10_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Not set' is converted in Japanese language according to the spec in Dashboard screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     var group_count = 0;
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
    //         cy.log(`[${index}]: ${row_info.text()}`);
    //         group_count = index + 1;
    //     }).then(() => {
    //         cy.log(`Group_count: ${group_count}`);
    //         for(let i = 0; i < group_count; i ++) {
    //             cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
    //             cy.wait(3000);
    //             cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //             .eq(0).click(); // Click Device Manager
    //             cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //             cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).then((group_name) => {
    //                 cy.log(`Group Name: ${group_name.text()} -->`)
    //             }) // Invoke the group name, not mandatory step
    //             cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click  group name according to the count
    //             cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-outlinedPrimary MuiButton-sizeMedium MuiButton-outlinedSizeMedium MuiButton-root MuiButton-outlined MuiButton-outlinedPrimary MuiButton-sizeMedium MuiButton-outlinedSizeMedium jss168 css-1glf8vk']`).click(); // click on Remote Setting button
    //             cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(2).then((feature_limit) => {
    //                 cy.log(`feature limit: ${feature_limit.text()}`);
    //                 if(feature_limit.text() === `なし`) {
    //                    cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-z3p14o']`).click(); // click cancel button
    //                 } else {
    //                     cy.log(`feature limit: ${feature_limit.text()}`);
    //                     cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(2).click();
    //                     cy.wait(2000);
    //                     cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`なし`).click();
    //                     cy.log(`Feature Limit: ${feature_limit.text()}`);
    //                     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
    //                 }
    //             });
    //          }
    //     });
    //     cy.wait(3000);
    //     cy.get('.jss128 > :nth-child(1) > :nth-child(1) > .MuiButtonBase-root').click({ force: true }); // Click on Dashboard button
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`contain`, `未設定`); // Scroll and check Feature Limit is すべて未設定 
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_11_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Partially set' is converted in Japanese language according to the spec in Dashboard screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(3).click(); // Click 'Test Group'
    //     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-outlinedPrimary MuiButton-sizeMedium MuiButton-outlinedSizeMedium MuiButton-root MuiButton-outlined MuiButton-outlinedPrimary MuiButton-sizeMedium MuiButton-outlinedSizeMedium jss168 css-1glf8vk']`).click(); // Click remote settings
    //     cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(2).then((feature_name) => {
    //         cy.log(feature_name.text());
    //         if(feature_name.text() === `なし`) {
    //             cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(2).click();
    //             cy.wait(2000);
    //             cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`ビジネスモード`).click();
    //             cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
    //         } else {
    //             cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-z3p14o']`).click(); // Click on cancel button
    //         }
    //     });
    //     cy.wait(3000);
    //     cy.get('.jss128 > :nth-child(1) > :nth-child(1) > .MuiButtonBase-root').click({ force: true }); // Click on Dashboard button
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`contain`, `一部設定`); // Scroll and check Feature Limit is すべて未設定 
    //     pt_co_obj.logout_process();
    // });
    
    // it(`TC_17_Verify that after selecting Japanese as ventana language, 
    //     'Last Used' text is translated to required Japanese text in Device List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiListItemText-root jss136 css-1qdq96j']`).click(); // Click Devices
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(7).scrollIntoView().should(`be.visible`);
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(7).then((element) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = element[0].getBoundingClientRect();
    //         console.log(rect.top, rect.right, rect.bottom, rect.left, rect.width, rect.height);
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     })
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(7).should(`contain`, `前回の翻訳`); // Check column name in device list 
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_9_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'All set' is converted in Japanese language according to the spec in Dashboard screen`, function() {
    //     pt_co_obj.login_process_test91();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     var group_count = 0;
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).each((row_info, index) => {
    //         cy.log(`[${index}]: ${row_info.text()}`);
    //         group_count = index + 1;
    //     }).then(() => {
    //         cy.log(`Group_count: ${group_count}`);
    //         for(let i = 0; i < group_count; i ++) {
    //             cy.visit(`https://cw-console.us.qa.pocketalk.com/dashboard`);
    //             cy.wait(3000);
    //             cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //             .eq(0).click(); // Click Device Manager
    //             cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //             cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).then((group_name) => {
    //                 cy.log(`Group Name: ${group_name.text()} -->`)
    //             }) // Invoke the group name, not mandatory step
    //             cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr div[class='TableBodyContainer_link-style-btn__3AmHn']`).eq(i).click(); // Click  group name according to the count
    //             cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-outlined MuiButton-outlinedPrimary MuiButton-sizeMedium MuiButton-outlinedSizeMedium MuiButton-root MuiButton-outlined MuiButton-outlinedPrimary MuiButton-sizeMedium MuiButton-outlinedSizeMedium jss168 css-1glf8vk']`).click(); // click on Remote Setting button
    //             cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(2).then((feature_limit) => {
    //                 cy.log(`feature limit: ${feature_limit.text()}`);
    //                 if(feature_limit.text() === `ビジネスモード` || feature_limit.text() === `カメラ付きビジネスモード` ) {
    //                    cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-z3p14o']`).click(); // click cancel button
    //                 } else {
    //                     cy.log(`feature limit: ${feature_limit.text()}`);
    //                     cy.get(`div[class='react-select__value-container react-select__value-container--has-value css-1a1oddf']`).eq(2).click();
    //                     cy.wait(2000);
    //                     cy.get(`div[class='react-select__menu css-hsb525-menu']`).contains(`ビジネスモード`).click();
    //                     cy.log(`Feature Limit: ${feature_limit.text()}`);
    //                     cy.get(`button[class='MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium css-160dx1k']`).click(); // Save button
    //                 }
    //             });
    //          }
    //     });
    //     cy.wait(3000);
    //     cy.get('.jss128 > :nth-child(1) > :nth-child(1) > .MuiButtonBase-root').click({ force: true }); // Click on Dashboard button
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1rrlim0']`).eq(1).scrollIntoView().should(`contain`, `すべて設定済`); // Scroll and check Feature Limit is すべて設定
    //     pt_co_obj.logout_process();
    // });
        
    // it(`TC_18_Verify that after selecting Japanese as ventana language, 
    //     'Mode' text is translated to required Japanese text in Device List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiListItemText-root jss136 css-1qdq96j']`).click(); // Click Devices
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(4).scrollIntoView().should(`be.visible`);
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(4).then((element) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = element[0].getBoundingClientRect();
    //         console.log(rect.top, rect.right, rect.bottom, rect.left, rect.width, rect.height);
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     })
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(4).should(`contain`, `機能制限`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_19_Verify that after selecting Japanese as ventana language, 
    //     'Product Model' text is translated to required Japanese text in Device Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
    //     var index_num;
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).each((elements, index) => {
    //         cy.log(`elements.text() ${index}: ${elements.text()}`);
    //         if(elements.text() === `端末モデル`) {
    //             index_num = index;
    //         }
    //     }).then(() => {
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`be.visible`);
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).then(($ele) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $ele[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`contain`, `端末モデル`);
    //     });
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_19_Verify that after selecting Japanese as ventana language, 
    //     'Product Model' text is translated to required Japanese text in Device Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
    //     var index_num;
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).each((elements, index) => {
    //         cy.log(`elements.text() ${index}: ${elements.text()}`);
    //         if(elements.text() === `端末モデル`) {
    //             index_num = index;
    //         }
    //     }).then(() => {
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`be.visible`);
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).then(($ele) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $ele[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`contain`, `端末モデル`);
    //     });
    //     pt_co_obj.logout_process();
    // });

// it(`TC_20_Verify that after selecting Japanese as ventana language, 
//     'Product Model' text is translated to required Japanese text in Times Translated screen`, function() {
//         pt_co_obj.login_process();
//         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
//         cy.get(':nth-child(3) > .css-1oo3t2n').click();
//         cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click();
//         //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
//         cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
//         cy.get(`button[class='applyButton']`).click();
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
//             const date_text = element.text();
//             expect(date_text).to.eq(`2024年12月 - 2024年12月`);
//         });
//         cy.get(`.TableHeaderContainer_table-header__3flep`).scrollIntoView({ easing: 'linear', duration: 500 }).should(`be.visible`);
//         cy.get(`.TableHeaderContainer_table-header__3flep`).then(($ele) => {
//             const viewportHeight = 768;
//             const viewportWidth = 1366;
//             const rect = $ele[0].getBoundingClientRect();
//             expect(rect.top).to.be.at.least(0);
//             expect(rect.bottom).to.be.lessThan(viewportHeight);  
//             expect(rect.left).to.be.at.least(0);
//             expect(rect.right).to.be.lessThan(viewportWidth);
//         });
//         cy.get(`.TableHeaderContainer_table-header__3flep`).should(`contain`, `端末モデル`);
//         pt_co_obj.logout_process();
//     });

    // it(`TC_21_Verify that after selecting Japanese as ventana language, 
    //     'IMEI' text is translated to required Japanese text in Device List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiListItemText-root jss136 css-1qdq96j']`).click(); // Click Devices
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).scrollIntoView().should(`be.visible`);
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).then((element) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = element[0].getBoundingClientRect();
    //         console.log(rect.top, rect.right, rect.bottom, rect.left, rect.width, rect.height);
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     })
    //     cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).should(`contain`, `IMEI2 / IMEI(内蔵)`); // Check column name in device list 
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_22_Verify that after selecting Japanese as ventana language, 
    //     'IMEI' text is translated to required Japanese text in Device Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
    //     var index_num;
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).each((elements, index) => {
    //         cy.log(`elements.text() ${index}: ${elements.text()}`);
    //         if(elements.text() === `IMEI2 / IMEI(内蔵)`) {
    //             index_num = index;
    //         }
    //     }).then(() => {
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`be.visible`);
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).then(($ele) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $ele[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`contain`, `IMEI2 / IMEI(内蔵)`);
    //     });
    //     pt_co_obj.logout_process();
    // });


// it(`TC_23_Verify that, after selecting Japanese as the Ventana Language, 
//     the English text 'IMEI' is converted into Japanese according to the spec in Times Translated screen`, function() {
//         pt_co_obj.login_process();
//         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
//         cy.get(':nth-child(3) > .css-1oo3t2n').click();
//         cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click();
//         //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
//         cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
//         cy.get(`button[class='applyButton']`).click();
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
//             const date_text = element.text();
//             expect(date_text).to.eq(`2024年12月 - 2024年12月`);
//         });
//         var index_num;
//         cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).each((elements, index) => {
//             cy.log(`elements.text() ${index}: ${elements.text()}`);
//             if(elements.text() === `IMEI2 / IMEI(内蔵)`) {
//             index_num = index;
//             }
//         }).then(() => {
//             cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(index_num).should(`be.visible`);
//             cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(index_num).then(($ele) => {
//             const viewportHeight = 768;
//             const viewportWidth = 1366;
//             const rect = $ele[0].getBoundingClientRect();
//             expect(rect.top).to.be.at.least(0);
//             expect(rect.bottom).to.be.lessThan(viewportHeight);  
//             expect(rect.left).to.be.at.least(0);
//             expect(rect.right).to.be.lessThan(viewportWidth);
//             });
//             cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(index_num).should(`contain`, `IMEI2 / IMEI(内蔵)`);
//         });
//         pt_co_obj.logout_process();
//     });

    // it(`TC_24_Verify that after selecting Japanese as ventana language, 
    //     'Date Last Used' text is translated to required Japanese text in Device Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
    //     var index_num;
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).each((elements, index) => {
    //         cy.log(`elements.text() ${index}: ${elements.text()}`);
    //         if(elements.text() === `最終翻訳日時`) {
    //             index_num = index;
    //         }
    //     }).then(() => {
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`be.visible`);
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).then(($ele) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $ele[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`contain`, `最終翻訳日時`);
    //     });
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_25_Verify that after selecting Japanese as ventana language, 
    //     'SIM Expiration Date' text is translated to required Japanese text in Device Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get('.MuiList-root > :nth-child(1) > .MuiButtonBase-root > .MuiListItemText-root').click(); // Click Devices
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr`).eq(0).contains(`746189978025895`).click(); // Click IMEI 746189978025895
    //     var index_num;
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).each((elements, index) => {
    //         cy.log(`elements.text() ${index}: ${elements.text()}`);
    //         if(elements.text() === `SIM有効期限`) {
    //             index_num = index;
    //         }
    //     }).then(() => {
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`be.visible`);
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).then(($ele) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $ele[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss256 css-f9zdqc']`).eq(index_num).should(`contain`, `SIM有効期限`);
    //     });
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_26_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Create Group' is converted in Japanese language according to the spec in Group List screen`, function() {
    //         pt_co_obj.login_process();
    //         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //         cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //         .eq(0).click(); // Click Device Manager
    //         cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //         cy.get(`button[id='addGroupButton']`).should(`be.visible`);
    //         cy.get(`button[id='addGroupButton']`).then(($el) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $el[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`button[id='addGroupButton']`).should(`contain`, `グループ管理`); // Check the Japanese language
    //         pt_co_obj.logout_process();
    //     });

    // it(`TC_27_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Create Group' is converted in Japanese language according to the spec in Group List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='MuiListItemIcon-root jss137 css-bo7qa5']`).trigger(`mouseover`); // Hover on create group + icon
    //     cy.get('.MuiTooltip-tooltip').should(`be.visible`);
    //     cy.get('.MuiTooltip-tooltip').then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get('.MuiTooltip-tooltip').should(`contain`, `グループ管理`); // Check the Japanese language
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_28_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Create Group' is converted in Japanese language according to the spec in Create Group screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`button[id='addGroupButton']`).click(); // Click the create group button
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-80emkm']`).should(`contain`, `グループ管理`); // Check the Japanese language of header
        
    //     for(let i =0; i < 2; i ++) {
    //         cy.get(`button[id='manageGroupButton']`).eq(i).should(`be.visible`);
    //         cy.get(`button[id='manageGroupButton']`).eq(i).then(($el) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $el[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`button[id='manageGroupButton']`).eq(i).should(`contain`, `グループ管理`); // Check the Japanese language create group button
    //     }
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_29_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Status of Remote Settings' is converted in Japanese language according to the spec in Group List screen`, function() {
    //         pt_co_obj.login_process();
    //         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //         cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //         .eq(0).click(); // Click Device Manager
    //         cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //         cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(3).scrollIntoView().should(`be.visible`);
    //         cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(3).then(($el) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $el[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`div[class='TableHeaderContainer_table-header-title-text___R91B']`).eq(3).should(`contain`, `リモート設定`); // Check the Japanese language
    //         pt_co_obj.logout_process();
    //     });

    // it(`TC_31_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Manage Group' is converted into Japanese according to the spec in Group Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`TG1`); // Check group name
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
    //     cy.get(`button[id='manageGroupButton']`).should(`be.visible`);
    //     cy.get(`button[id='manageGroupButton']`).then(($el) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $el[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`button[id='manageGroupButton']`).should(`contain`, `グループ管理`); // Check the Japanese language
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_32_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Manage Group' is converted into Japanese according to the spec in Group Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
    //     for(let i =0; i < 2; i++) {
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).eq(i).should(`be.visible`);
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).eq(i).then(($el) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $el[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss167 css-f9zdqc']`).eq(i).should(`contain`, `グループ管理`); // Check the Japanese language
    //     }
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_33_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Manage Group' is converted into Japanese according to the spec in Create Group screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`button[id='addGroupButton']`).click(); // click on create group
    //     for(let i =0; i < 2; i++) {
    //         cy.get(`button[id='manageGroupButton']`).eq(i).should(`be.visible`);
    //         cy.get(`button[id='manageGroupButton']`).eq(i).then(($el) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $el[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`button[id='manageGroupButton']`).eq(i).should(`contain`, `グループ管理`); // Check the Japanese language
    //     }
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_34_Verify that, after selecting Japanese as the Ventana Language, 
    //     English text 'Ungrouped Devices' is converted in Japanese language according to the spec in Manage Group modal`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
    //     .eq(0).click(); // Click Device Manager
    //     cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
    //     cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
    //     cy.get(`button[id='manageGroupButton']`).eq(0).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss521 css-f9zdqc']`).should(`be.visible`);
    //     cy.get('.css-1rzdnss > .jss519 > .manage-group-device-left > .jss520 > .MuiTypography-root').then(($el) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $el[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get('.css-1rzdnss > .jss519 > .manage-group-device-left > .jss520 > .MuiTypography-root').should(`contain`, `グループに追加可能な端末`); // Check the Japanese language
    //     cy.get('.jss511 > .MuiTypography-root').click(); // cancel button
    //     pt_co_obj.logout_process();
    // });

//     it(`TC_35_Verify that, after selecting Japanese as the Ventana Language, 
//         English text 'Group Devices' is converted in Japanese language according to the spec Manage Group modal`, function() {
//         pt_co_obj.login_process();
//         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
//         cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1oo3t2n']`)
//         .eq(0).click(); // Click Device Manager
//         cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-1p2833y']`).click(); // Click Groups
//         cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).should(`contain`,`Test Group`); // Check group name
//         cy.get(`div[class='TableBodyContainer_tableRowContainer__ph8yw'] tr td div div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Test Group`).click(); // Click on the group name
//         cy.get(`button[id='manageGroupButton']`).eq(0).click();
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss521 css-f9zdqc']`).should(`be.visible`);
//         cy.get('.css-1rzdnss > .jss519 > .manage-group-device-right > .jss520 > .MuiTypography-root').then(($el) => {
//                 const viewportHeight = 768;
//                 const viewportWidth = 1366;
//                 const rect = $el[0].getBoundingClientRect();
//                 expect(rect.top).to.be.at.least(0);
//                 expect(rect.bottom).to.be.lessThan(viewportHeight);
//                 expect(rect.left).to.be.at.least(0);
//                 expect(rect.right).to.be.lessThan(viewportWidth);
//         });
//         cy.get('.css-1rzdnss > .jss519 > .manage-group-device-right > .jss520 > .MuiTypography-root').should(`contain`, `このグループに追加済の端末`); // Check the Japanese language
//         cy.get('.jss511 > .MuiTypography-root').click(); // cancel button
//         pt_co_obj.logout_process();
//     });

// it(`TC_36_Verify that, after selecting Japanese as the Ventana Language, 
//     the English text 'Use frequencies' is converted into Japanese according to the spec In Translation From screen`, function() {
//         pt_co_obj.login_process();
//         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
//         cy.get(':nth-child(3) > .css-1oo3t2n').click();
//         cy.get('.MuiList-root > :nth-child(2) > .MuiButtonBase-root > .MuiListItemText-root').click();
//         //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
//         cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
//         cy.get(`button[class='applyButton']`).click();
//         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
//             const date_text = element.text();
//             expect(date_text).to.eq(`2024年12月 - 2024年12月`);
//         });
//         cy.wait(2000);
//         cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).scrollIntoView({ easing: 'linear', duration: 1000 }).should(`be.visible`);
//         cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).then(($ele) => {
//             const viewportHeight = 768;
//             const viewportWidth = 1366;
//             const rect = $ele[0].getBoundingClientRect();
//             expect(rect.top).to.be.at.least(0);
//             expect(rect.bottom).to.be.lessThan(viewportHeight);  
//             expect(rect.left).to.be.at.least(0);
//             expect(rect.right).to.be.lessThan(viewportWidth);
//         });
//         cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).should(`contain`, `利用回数（期間内合計）`);
//         pt_co_obj.logout_process();
//     });

    // it(`TC_37_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Use frequencies' is converted into Japanese according to the spec in Translation To screen`, function() {
    //         pt_co_obj.login_process();
    //         cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //         cy.get(':nth-child(3) > .css-1oo3t2n').click();
    //         cy.get('.MuiList-root > :nth-child(3) > .MuiButtonBase-root > .MuiListItemText-root').click();
    //         //-------------------Assertion Calendar (Dec 2024 - Dec 2024) Switch view is Day-------------------
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).click();
    //         cy.get(`div[class='leftCalender'] div[class='calenderContainer'] div[class='cellBasic']`).eq(11).click();
    //         cy.get(`button[class='applyButton']`).click();
    //         cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-rom4k7']`).then((element) => {
    //             const date_text = element.text();
    //             expect(date_text).to.eq(`2024年12月 - 2024年12月`);
    //         });
    //         cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).scrollIntoView({ easing: 'linear', duration: 500 }).should(`be.visible`);
    //         cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).then(($ele) => {
    //             const viewportHeight = 768;
    //             const viewportWidth = 1366;
    //             const rect = $ele[0].getBoundingClientRect();
    //             expect(rect.top).to.be.at.least(0);
    //             expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //             expect(rect.left).to.be.at.least(0);
    //             expect(rect.right).to.be.lessThan(viewportWidth);
    //         });
    //         cy.get(`div[class='TableHeaderContainer_table-header-title__3RYAH']`).eq(1).should(`contain`, `利用回数（期間内合計）`);
    //         pt_co_obj.logout_process();
    // });

    // it(`TC_38_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Total Users' is converted into Japanese according to the spec in User List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();

    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).scrollIntoView().should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-1u0vcp9']`).should(`contain`, `ユーザー一覧`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_39_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Search by Username / Email / Role' is converted into Japanese according to the spec in User List screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();

    //     cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).scrollIntoView().should(`be.visible`);
    //     cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`input[class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd css-1uvydh2']`).should(`have.attr`, `placeholder`, `ユーザー名／メールアドレス／権限で検索`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_40_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Name' is converted into Japanese according to the spec in User Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click();
    //     cy.get(`div[class='TableBodyContainer_link-style-btn__3AmHn']`).contains(`Tanvir`).click();
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`contain`, `名前`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_41_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Name' is converted into Japanese according to the spec in User Details screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 css-ty5a0o']`).should(`contain`, `名前`);
    //     pt_co_obj.logout_process();
    // });

    
    // it(`TC_42_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Email' is converted into Japanese according to the spec In Corporate Profile screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.visit(`https://cw-console.us.qa.pocketalk.com/corporateprofile`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss352 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss352 css-f9zdqc']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).should(`contain`, `メールアドレス`);
    //     pt_co_obj.logout_process();
    // });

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
    
    // it(`TC_44_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Email Address' is converted into Japanese according to the spec Personal Profile screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.visit(`https://cw-console.us.qa.pocketalk.com/personalsetting`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss342 css-f9zdqc']`).should(`contain`, `メールアドレス`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_45_Verify that the English text 'Announcements' is converted into 
    //     Japanese according to the spec after the system language is changed to Japanese in Notification Modal`, function() {
    //     pt_co_obj.login_process_us_enisha();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(0).click(); // Notification button is clicked
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss102 css-o77gyg']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss102 css-o77gyg']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss102 css-o77gyg']`).should(`contain`, `アナウンス`);
    //     pt_co_obj.logout_process();
    // });

    
    // it(`TC_30_Verify that, after selecting Japanese as the Ventana Language, 
    //     the English text 'Wifi Setting' is converted into Japanese according to the spec in Group List screen`, function() {
    //     cy.log(`This test case is manually tested and updated in the report.`)
    // });

    // it(`TC_46_Verify that the English text 'No Announcement' is converted into 
    //     Japanese according to the spec after the system language is changed to Japanese in Notification Modal`, function() {
    //     pt_co_obj.login_process_us_enisha();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(0).click(); // Notification button is clicked
    //     cy.wait(5000);
    //     cy.get('.jss100 > :nth-child(2)').click(); // Announcement tab is clicked
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss113 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss113 css-f9zdqc']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss113 css-f9zdqc']`).should(`contain`, `アナウンスはありません`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_47_Verify that the English text 'No Announcements Available Now' is converted into 
    //     Japanese according to the spec after the system language is changed to Japanese in Notification Modal`, function() {
    //     pt_co_obj.login_process_us_enisha();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(0).click(); // Notification button is clicked
    //     cy.wait(5000);
    //     cy.get('.jss100 > :nth-child(2)').click(); // Announcement tab is clicked
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss114 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss114 css-f9zdqc']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss114 css-f9zdqc']`).should(`contain`, `閲覧可能なアナウンスはありません`);
    //     pt_co_obj.logout_process();
    // });

    // it(`TC_48_Verify that 'Record Translation History' text is translated into 
    //     Japanese based on the system language change in Security Settings screen`, function() {
    //     pt_co_obj.login_process();
    //     cy.get(`html`).should(`have.attr`, `lang`, `ja`); // Asserrt html attribute lang is `ja`
    //     cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge jss95 css-1turec7']`).eq(1).click(); // Settings button is clicked
    //     cy.get(':nth-child(1) > :nth-child(3) > .MuiButtonBase-root').click(); //Security screen
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss397 css-f9zdqc']`).should(`be.visible`);
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss397 css-f9zdqc']`).then(($ele) => {
    //         const viewportHeight = 768;
    //         const viewportWidth = 1366;
    //         const rect = $ele[0].getBoundingClientRect();
    //         expect(rect.top).to.be.at.least(0);
    //         expect(rect.bottom).to.be.lessThan(viewportHeight);  
    //         expect(rect.left).to.be.at.least(0);
    //         expect(rect.right).to.be.lessThan(viewportWidth);
    //     });
    //     cy.get(`p[class='MuiTypography-root MuiTypography-body1 jss397 css-f9zdqc']`).should(`contain`, `アナリティクスに翻訳履歴を保存`);
    //     pt_co_obj.logout_process();
    // });
});