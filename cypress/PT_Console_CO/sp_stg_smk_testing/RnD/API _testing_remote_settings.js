/// <reference types="cypress" />

describe('Backend API Smoke Test - Response Validation', () => {
    const apiUrl = 'https://cw-console.us.qa.pocketalk.com/iotconsoleapi-co/api/pub/getremotesetting/v2';
    const imei = '339998110000022';
    const headers = {
        'Cookie': 'XSRF-TOKEN=e9a6741d-69e4-4b40-997a-9c85b81ff4cb'
    };

    const expectedResponse = {
        result_code: "OK",
        imei: "339998110000022",
        group_id: 13,
        group_name: "hotfix check group",
        delete: {
            delete_data_flag: 1,
            delete_data_order_date: "202502010525004"
        },
        mode: {
            mode_update_flag: 1,
            mode_id: 1,
            mode_name: "None",
            mode_order_date: "202502010525004",
            setting_pocketalk_center: 1,
            setting_notification_settings_display_of_notifications: 0,
            setting_notification_settings_display_of_medal_notifications: 1,
            setting_notification_settings_group_translation: 0,
            setting_notification_settings_software_update_display_on_home_screen: 0,
            setting_notification_settings_software_update_display_on_setting_icon: 0,
            setting_communication_plan_display_sim_usage_period: 0,
            setting_support: 0,
            camera_translation_camera_activation: 0,
            camera_translation_automatic_translation_language_setting: 0,
            camera_translation_camera_translation_history: 0,
            camera_translation_flash: 0,
            convert_units: 0,
            unit_conversion_currency_conversion_select_source_currency: 0,
            unit_conversion_currency_conversion_select_post_translation_currency: 0,
            unit_conversion_length_conversion_select_source_units: 0,
            unit_conversion_length_conversion_select_units_after_conversion: 0,
            unit_conversion_weight_conversion_select_source_units: 0,
            unit_conversion_weight_conversion_select_units_after_conversion: 0,
            unit_conversion_temperature_conversion_select_source_units: 0,
            unit_conversion_temperature_conversion_select_post_conversion_units: 0,
            conversation_lesson: 1,
            medal: 1,
            group_translation: 0,
            group_translation_send_image: 0,
            group_translation_display_partner_languages: 0,
            group_translation_display_group_information: 0,
            group_translation_edit_profile: 0,
            group_translation_browser_view: 0,
            group_translation_cancel: 0,
            disable_e_sim: 0,
            sentio_ad_in_device_menu: 0,
            area_china_mode: 1,
            screen_share: 0,
            flag_selection: 0,
            auto_direction: 0,
            reset: 0
        },
        common: {
            common_update_flag: 1,
            pin_code: "132345",
            sleep_time: 0,
            save_history: {
                local_save_translation_history: -1,
                auto_delete_data_time: 0
            },
            mobile_data_editable: 1,
            wifi_editable: 1,
            auto_update_flg: null,
            common_setting_order_date: "202502010643003",
            wifis: []
        }
    };

    it('should validate the response structure and values', () => {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: { imei },
            headers
        }).then((response) => {
            // Validate the response body
            expect(response.body).to.have.property('result_code', expectedResponse.result_code);
            expect(response.body).to.have.property('imei', expectedResponse.imei);
            expect(response.body).to.have.property('group_id', expectedResponse.group_id);
            expect(response.body).to.have.property('group_name', expectedResponse.group_name);
            expect(response.body.delete).to.deep.equal(expectedResponse.delete);
            expect(response.body.mode).to.deep.equal(expectedResponse.mode);
            expect(response.body.common).to.deep.equal(expectedResponse.common);
        });
    });

    it('should assert the local_save_translation_history key', () => {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: { imei },
            headers
        }).then((response) => {
            // Validate the local_save_translation_history key
            expect(response.body.common.save_history).to.have.property('local_save_translation_history', expectedResponse.common.save_history.local_save_translation_history);
        });
    });

    it('should validate the delete data flag', () => {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: { imei },
            headers
        }).then((response) => {
            // Validate the delete_data_flag
            expect(response.body.delete).to.have.property('delete_data_flag', expectedResponse.delete.delete_data_flag);
        });
    });

    it('should validate the mode update flag', () => {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: { imei },
            headers
        }).then((response) => {
            // Validate the mode_update_flag
            expect(response.body.mode).to.have.property('mode_update_flag', expectedResponse.mode.mode_update_flag);
        });
    });

    it('should validate the pin code', () => {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: { imei },
            headers
        }).then((response) => {
            // Validate the pin_code
            expect(response.body.common).to.have.property('pin_code', expectedResponse.common.pin_code);
        });
    });

    it(`local_save_translation_history should be -1`, function() {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: { imei },
            headers
        
        })
    })
});