class Login {
    visit_url() {
        return cy.visit(Cypress.env(`pt_co_url`));
    }
    valid_username() {
        cy.get(`input[id='username']`).type(Cypress.env(`pt_co_user`));
    }
    valid_password() {
        cy.get(`input[id='password']`).type(Cypress.env(`pt_co_pw`));
    }
    successful_response() {
        return cy.request(Cypress.env(`pt_co_url`));
    }
    // Combining all the upper individual activites or tasks in a single tasks and call it as method
    login_process_us_bjit_tamanna() {
        cy.visit(Cypress.env(`pt_co_url`));
        cy.get(`input[id='username']`).type(`us.bjit.tamanna@yopmail.com`);
        cy.get(`input[id='password']`).type(`Juthi!12345`);
        cy.wait(this.wait_time1());
        cy.get(`button[type='submit']`).click();
    }

    login_process_us_enisha() {
        cy.visit(Cypress.env(`pt_co_url`));
        cy.get(`input[id='username']`).type(`us.enisha@yopmail.com`);
        cy.get(`input[id='password']`).type(`PTConsoleQA12345`);
        cy.wait(this.wait_time1());
        cy.get(`button[type='submit']`).click();
    }

    login_process_test91() {
        cy.visit(Cypress.env(`pt_co_url`));
        cy.get(`input[id='username']`).type(`test91@yopmail.com`);
        cy.get(`input[id='password']`).type(`PTConsoleQA12345`);
        cy.wait(this.wait_time1());
        cy.get(`button[type='submit']`).click();
    }

    login_process() {
        cy.visit(Cypress.env(`pt_co_url`));
        cy.get(`input[id='username']`).type(Cypress.env(`pt_co_user`));
        cy.get(`input[id='password']`).type(Cypress.env(`pt_co_pw`));
        cy.wait(this.wait_time1());
        cy.get(`button[type='submit']`).click();
    }

    logout_process() {
        cy.get(`button[class='MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-edgeEnd MuiIconButton-sizeLarge css-1x17tp4']`).click();
        cy.get(`ul[class='MuiList-root MuiList-padding css-1ontqvh'] div`).eq(3).click(); // Below statement is also ok to use
        // cy.get(`div[class='MuiButtonBase-root MuiListItemButton-root MuiListItemButton-gutters MuiListItemButton-root MuiListItemButton-gutters css-pa5izj']`)
        // .eq(3).click();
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
}

export const screenshot_obj = new Login();
export const login_obj = new Login();
export const logout_obj = new Login();
export const http_mock_obj = new Login();
export const pt_co_obj = new Login();
export const http_mock_obj1 = new Login();