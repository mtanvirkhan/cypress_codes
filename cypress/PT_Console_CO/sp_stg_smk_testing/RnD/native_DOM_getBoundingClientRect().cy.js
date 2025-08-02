describe('Visit Local URL', () => {
    it('loads the HTML page successfully', () => {
      // Replace the URL below with your specific URL
      cy.visit('http://127.0.0.1:3001/cypress/PT_Console_CO/smoke_sprint_testing/native_DOM_getBoundingClientRect().html');

      cy.get(`p[class='message']`).then((element) => {
        cy.log(`p elements: ${element.text()}`);
      });

      cy.get(`p[class='message']`).eq(2).then((element) => {
        cy.log(`p element: ${element.text()}`);
        cy.log(`element[0].textContent: ${element[0].textContent}`);
        const rect = element[0].getBoundingClientRect();
        cy.log(rect.top);
        cy.log(rect.bottom);
        cy.log(rect.right);
        cy.log(rect.left);
      });

      cy.get(`p[class='message']`).then((element) => {
        for(let i =0; i < 7; i ++) {
          cy.log(`element[${i}].textContent: ${element[i].textContent}`);
            const rect = element[i].getBoundingClientRect();
            cy.log(rect.top);
            cy.log(rect.bottom);
            cy.log(rect.right);
            cy.log(rect.left);
        }
      });

      cy.get(`p[class='message']`).each((element, index) => {
        cy.log(`[${index}]: ${element.text()}`);
        cy.log(`element[0].textContent: ${element[0].textContent}`);
        const rect = element[0].getBoundingClientRect();
        cy.log(rect.top);
        cy.log(rect.bottom);
        cy.log(rect.right);
        cy.log(rect.left);
      });

      cy.get(`div[id='main']`).then((element) => {
        cy.log(element.text());
      });
    });
  });