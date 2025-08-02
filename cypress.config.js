const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: 'cypress/PT_Console_CO/sp_stg_smk_testing/sp38_stg_testing/*.js'
  },
    defaultCommandTimeout: 10000,
  env: {
    pt_co_url: `https://auth.global.qa.pocketalk.com/u/login`,
    pt_co_user: `tanvir.khan@bjitgroup.com`,
    pt_co_pw: `0099330027tTr2`,
    pt_co_auth0_authorization: `Auth0-Token eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImhtbEhzOTJvQ2ZvaWJmekhkWW81OSJ9.eyJjdXN0b21lcl9pZCI6IkFCQ0QxMjM0NTY3ODkwMTIzNDUzIiwiY3VzdG9tZXJfbmFtZSI6IkJKSVQgUUEgVCBDT1JQIiwiYWRtaW5fZW1haWwiOiJ0YW52aXIua2hhbkBiaml0Z3JvdXAuY29tIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmdsb2JhbC5xYS5wb2NrZXRhbGsuY29tLyIsInN1YiI6ImF1dGgwfDY2ZDkyNTc3MDc1ZWUzZTBmYWUyODE3MSIsImF1ZCI6WyJodHRwczovL2FwaS5wb2NrZXRhbGsuY29tIiwiaHR0cHM6Ly9jcm93bi1xYS5qcC5hdXRoMC5jb20vdXNlcmluZm8iXSwiaWF0IjoxNzM3MzEwNTA5LCJleHAiOjE3MzczMTIzMDksInNjb3BlIjoib3BlbmlkIHByb2ZpbGUgZW1haWwiLCJvcmdfaWQiOiJvcmdfdkJJbHM2cjZmU1duMlVQaiIsImF6cCI6ImJYMHZrbjkxcWVLYVN5d0tZTEdDSkU1dlZ2c0tvWVNTIn0.KJ7uRaZmq8Z9WgmGKlES29CbQWYLeY34lxZNfJg2w2YNwWY3I6tSSmKEqmwz_xfuj4MHnblPJv5fJpLyMYun4jPtbNzLJFwYfhIaRZXwin_QPTIh6YNXkgE_Jryyk6gCwAnobCZYd-Z_Pug4uIBSiCZJP8Q34WBZGF_Yfy9H0BzGbgP1lpo5BHy9ybS09q8yha0M-rttHAE_2c1QBPOkTiwEJjhTsImzfZAR3nxn-JRJ_m0xTCzlRvptl1lgd13vngUeo1ZZKDmGroENc0qd5_ZMJUTZ5KXmS5laNk4gK6oiOL5tEmJtw94ij6kofvYGVKydO0GDQHw2wL4pD7f7gA`,
    pt_co_console_authorization: `Console-Token eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ0YW52aXIua2hhbkBiaml0Z3JvdXAuY29tIiwicm9sZXMiOiJBZG1pbiIsInBsYW5zIjoiMyIsImlhdCI6MTczNzMwMDI2OCwiZXhwIjoxNzY4ODM2MjY4fQ.kErgyfnoejHJRn-mC8YRM9bAmOXmD1SL-2sO_zdtyh-tD-1MoRemdVpcrX-0-tytY56XgBU1z9ACJ1ee9ZsQcA`,
    
    shop_url: `https://rahulshettyacademy.com/seleniumPractise`
  },
});
