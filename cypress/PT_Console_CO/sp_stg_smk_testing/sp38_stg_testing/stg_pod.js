class Login_Logout_SC {

    resolution() {
        return cy.viewport(1920, 1080);
    }

    invalid_login_process() {
        this.resolution();
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        cy.get(`input[id='username']`).type(`rifat.shadman@bjitgroup.com`);
        cy.get(`input[id='password']`).type(`PTConsoleQA12345`);
        cy.get(`button[type='submit']`).click();
        cy.wait(this.wait_time3());
    }

    login_process() {
        this.resolution();
        // Visiting the main app
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        // Now let's say the app redirects to the auth domain
        cy.origin('https://auth.global.stg.pocketalk.com', () => {
            cy.get(`input[id='username']`).type(`rifat.shadman@bjitgroup.com`);
            cy.get(`input[id='password']`).type(`PTConsoleQA123456`);
            cy.get(`button[type='submit']`).click();
        })
        cy.wait(this.wait_time3());
    }

    login_process_success_msg() {
        cy.intercept('POST', 'https://console.stg.pocketalk.com/iotconsoleapi-co/api/authenticate').as('loginRequest');
        this.login_process();
        cy.wait('@loginRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            expect(interception.response.body.message).to.eq('LOGIN_SUCCESS');
        });
    }

    login_process_r() {
        this.resolution();
        // Visiting the main app
        cy.visit(`https://console.stg.pocketalk.com/dashboard`);
        // Now let's say the app redirects to the auth domain
        cy.origin('https://auth.global.stg.pocketalk.com', () => {
            cy.get(`input[id='username']`).type(`r.shadman@bjitgroup.com`);
            cy.get(`input[id='password']`).type(`PTConsoleQA@12345`);
            cy.get(`button[type='submit']`).click();
        })
        cy.wait(this.wait_time3());
    }

    login_process_r_success_msg() {
        cy.intercept('POST', 'https://console.stg.pocketalk.com/iotconsoleapi-co/api/authenticate').as('loginRequest');
        this.login_process_r();
        cy.wait('@loginRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            expect(interception.response.body.message).to.eq('LOGIN_SUCCESS');
        });
    }

    logout_process() {
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).click();
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div`).eq(3).click(); // Below statement is also ok to use
        cy.wait(this.wait_time3());
    }

    screenshot(testcaseNo, scenario) {
        cy.wait(this.wait_time2());
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        cy.screenshot(`TC_CO_Smoke_${testcaseNo}_${scenario}_${timestamp}`, { capture: 'fullPage' });
    }

    wait_time1() {
        const minTime = 1500; // Minimum wait time in milliseconds
        const maxTime = 2500; // Maximum wait time in milliseconds
        const randomWaitTime = Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
        return randomWaitTime;
    }

    wait_time2() {
        const minTime = 5000; // Minimum wait time in milliseconds
        const maxTime = 6000; // Maximum wait time in milliseconds
        const randomWaitTime = Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
        return randomWaitTime;
    }

    wait_time3() {
        const minTime = 9000; // Minimum wait time in milliseconds
        const maxTime = 10000; // Maximum wait time in milliseconds
        const randomWaitTime = Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
        return randomWaitTime;
    }

    auth0_authorization () {
        return 'Auth0-Token eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ijk1eVowR1ZHd2xadmZnZjB6ZE9qXyJ9.eyJjdXN0b21lcl9pZCI6IkZPdlpObTVkYjZHY3ViTmN4cjNKIiwiY3VzdG9tZXJfbmFtZSI6IkZhcmhhbiBDb3JwIiwiYWRtaW5fZW1haWwiOiJkZXYuZmFyaGFuLnphbWFuQGV4YW1wbGUuY29tIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmdsb2JhbC5zdGcucG9ja2V0YWxrLmNvbS8iLCJzdWIiOiJhdXRoMHw2NmVhNzAzNmE0NWU2NmNiNTMxMzhhMDEiLCJhdWQiOlsiaHR0cHM6Ly9hcGkucG9ja2V0YWxrLmNvbSIsImh0dHBzOi8vY3Jvd24tc3RnLmpwLmF1dGgwLmNvbS91c2VyaW5mbyJdLCJpYXQiOjE3NDg0OTM0MzQsImV4cCI6MTc0ODQ5NTIzNCwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCIsIm9yZ19pZCI6Im9yZ19aanNiZGg3NkhqYWlJTE94IiwiYXpwIjoibWo0QmNXYXVsR29EYnBqUVNHTm8ydFhWTFhoOGllRDQifQ.pIHFighx06zv-4_N5tv2BwtYSanMoesrPQBOYlXyt1HW88UjJDMEFJVLyafcRZYhlheHMj5596rhPrObhyo1j227eMd5PqBr3WScB2mKyHKXMqwqqwo8q_3osbwTZTkpKvEkb3j_OfaZ214sMx4DVQNSVU--Tvw2AxafKzZlSVgVuDOn46tSYNazBPryvZfa5J23SlrPuIXVe73GkT0InJjtq16Jg7DVElS2Zs0F6240nVuUi35IjW9GHskbIh115anYkS1y5KoP7vbSQhwkXt7HopHNNZiYBByrlDQY56tx1hPq3WPFvWAgoWrSlJNgaoOVY1z0SNjDnUd3Yyu6Bw'
    }

    console_authorization () {
        return 'Console-Token eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyaWZhdC5zaGFkbWFuQGJqaXRncm91cC5jb20iLCJyb2xlcyI6IkFkbWluIiwicGxhbnMiOiIxIiwiaWF0IjoxNzQ4NDE5MDk5LCJleHAiOjE3Nzk5NTUwOTl9.kbl-Gs2bHyZo7HC7N30H1Oxjw1o_IYABRa-QKAQs4Ujjf6WrqLqyx-GS0ja6rbgfYmGBFmbM5qZekn1t2y-_5Q'
    }
}

export const pt_co_obj = new Login_Logout_SC();