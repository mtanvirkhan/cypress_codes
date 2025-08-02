describe('Device List API Tests', () => {
    const apiUrl = 'https://console.stg.pocketalk.com/iotconsoleapi-co/api/private/device-list?rowLimitPerPage=1000&currentPageNumber=0&sortDirection=&searchText=&colName=&groupId=';

    it('should return an empty array when searchText does not match any device', () => {
        cy.request({
            method: 'GET',
            url: apiUrl,
            qs: {
            rowLimitPerPage: 100,
            currentPageNumber: 0,
            sortDirection: '',
            searchText: '',
            colName: '',
            groupId: ''
            },
            headers: {
            'accept': 'application/json, text/plain, */*',
            'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
            'auth0-authorization': 'Auth0-Token eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ijk1eVowR1ZHd2xadmZnZjB6ZE9qXyJ9.eyJjdXN0b21lcl9pZCI6IkZPdlpObTVkYjZHY3ViTmN4cjNKIiwiY3VzdG9tZXJfbmFtZSI6IkZhcmhhbiBDb3JwIiwiYWRtaW5fZW1haWwiOiJkZXYuZmFyaGFuLnphbWFuQGV4YW1wbGUuY29tIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmdsb2JhbC5zdGcucG9ja2V0YWxrLmNvbS8iLCJzdWIiOiJhdXRoMHw2NmVhNzAzNmE0NWU2NmNiNTMxMzhhMDEiLCJhdWQiOlsiaHR0cHM6Ly9hcGkucG9ja2V0YWxrLmNvbSIsImh0dHBzOi8vY3Jvd24tc3RnLmpwLmF1dGgwLmNvbS91c2VyaW5mbyJdLCJpYXQiOjE3NTAzMjI3MzMsImV4cCI6MTc1MDMyNDUzMywic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCIsIm9yZ19pZCI6Im9yZ19aanNiZGg3NkhqYWlJTE94IiwiYXpwIjoibWo0QmNXYXVsR29EYnBqUVNHTm8ydFhWTFhoOGllRDQifQ.UgsItyfAJLI3ggh_oQDyPeXXVbobTzj3FBwgZyjF2hF-QAcDuAC5Ha79lf6GBpcQjPxP9Z3lTMXyxGiVNLeL7rkf4kOtvlyw34ejZdvPmUk1R-3jFM8lbcvrDRv0hnBqU84D3MLBha5AAJkTm2KY78afHoUjR4r39U2bfXJ9SKLO3sWQ0y9k87WFlp2SJufqFqDs9FNwfey52CRxHBBZaj0-N5zS2bmrP6PQJjJgscTXfi9yMFl0Ydvl-rJy2h58o-iuh-YGCNauYClGmu7c6j6XsETRqS_kRsY7-6abSifG4SjarY8ZQ5sBh6hJvRfhljbWoxL9yXFPg0lifP933g',
            'console-authorization': 'Console-Token eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyaWZhdC5zaGFkbWFuQGJqaXRncm91cC5jb20iLCJyb2xlcyI6IkFkbWluIiwicGxhbnMiOiIxIiwiaWF0IjoxNzUwMjk5NjMyLCJleHAiOjE3ODE4MzU2MzJ9.EYqdjrnW95h_gfR12-0-6w9YMzCM9oJbtdJBQtVUkIckiabo-oxz2-q-jnyrNql-xfTTFpRqdHSAgYaQ3hDxiA',
            'priority': 'u=1, i',
            'referer': 'https://console.stg.pocketalk.com/devicelist',
            'sec-ch-ua': '"Google Chrome";v="137", "Chromium";v="137", "Not/A)Brand";v="24"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-origin',
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36',
            'x-xsrf-token': '4dba9553-a0a1-4890-8fde-6336e2566e29'
            },
            cookies: {
            '_ga': 'GA1.1.1805768314.1688010701',
            '_ga_2DLP278ETJ': 'GS1.1.1740364568.8.0.1740364569.0.0.0',
            '_ga_WBCCSLWJX2': 'GS2.1.s1750126431$o155$g0$t1750126431$j0$l0$h0',
            '_legacy_auth0.mj4BcWaulGoDbpjQSGNo2tXVLXh8ieD4.is.authenticated': 'true',
            'auth0.mj4BcWaulGoDbpjQSGNo2tXVLXh8ieD4.is.authenticated': 'true',
            '_legacy_auth0.mj4BcWaulGoDbpjQSGNo2tXVLXh8ieD4.organization_hint': '"org_Zjsbdh76HjaiILOx"',
            'auth0.mj4BcWaulGoDbpjQSGNo2tXVLXh8ieD4.organization_hint': '"org_Zjsbdh76HjaiILOx"',
            'XSRF-TOKEN': '4dba9553-a0a1-4890-8fde-6336e2566e29',
            '_ga_YP22J0LB75': 'GS2.1.s1750322730$o72$g0$t1750322731$j59$l0$h0'
            }
        }).then((response) => {
            const groupNameAPI = [];
            //expect(response.status).to.eq(200);
            const responseBody = response.body;
            cy.log('Response Body:', JSON.stringify(responseBody, null, 2));
            if (responseBody.details && Array.isArray(responseBody.details.devices)) {
                for(let i = 0; i < responseBody.details.devices.length; i++) {
                    groupNameAPI.push(JSON.stringify(responseBody.details.devices[i].groupName));
                }
            }
            //cy.log('Group Names:', responseBody.details.devices[0]);
            cy.log('Group Names:', groupNameAPI);
            // Assert that the devices array is empty
            //expect(responseBody.details && Array.isArray(responseBody.details.devices) ? responseBody.details.devices.length : 0).to.eq(0);
        });
    });
});