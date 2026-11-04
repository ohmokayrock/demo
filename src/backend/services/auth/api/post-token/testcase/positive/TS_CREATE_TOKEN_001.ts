import * as testContext from "../../../../shared/test-context";
import * as utils from '../../../../../../../../core/utils/utils';

const testCases = [
  {
    "TS_CREATE_TOKEN_001": {
      api: [
        {
          nameApi:
            testContext.backendConfig.all_item.services.auth.post_token.api.name_api,
          description: "Post Token",
          request: {
            url: testContext.baseUrl + testContext.backendConfig.all_item.services.auth.post_token.api.prefix,
            method: "POST",
            body: {
              "username": "emilys",
              "password": "emilyspass",
              "expiresInMins": 30
            }
          },
          response: {
            statusCode: 200,
            expectResponse: {
              "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJlbWlseXMiLCJlbWFpbCI6ImVtaWx5LmpvaG5zb25AeC5kdW1teWpzb24uY29tIiwiZmlyc3ROYW1lIjoiRW1pbHkiLCJsYXN0TmFtZSI6IkpvaG5zb24iLCJnZW5kZXIiOiJmZW1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL2VtaWx5cy8xMjgiLCJpYXQiOjE3OTAxNDczNzgsImV4cCI6MTc5MDE0OTE3OH0.WBmV29Hp85EHKUhf6F_gARvp5B-gvH7qhqU1CbQT7fU",
              "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJlbWlseXMiLCJlbWFpbCI6ImVtaWx5LmpvaG5zb25AeC5kdW1teWpzb24uY29tIiwiZmlyc3ROYW1lIjoiRW1pbHkiLCJsYXN0TmFtZSI6IkpvaG5zb24iLCJnZW5kZXIiOiJmZW1hbGUiLCJpbWFnZSI6Imh0dHBzOi8vZHVtbXlqc29uLmNvbS9pY29uL2VtaWx5cy8xMjgiLCJpYXQiOjE3OTAxNDczNzgsImV4cCI6MTc5MjczOTM3OH0.hKAgTuBRYgNF0qHkzyoz5Ko5Gz81yrVsX7aHv6kipJY",
              "id": 1,
              "username": "emilys",
              "email": "emily.johnson@x.dummyjson.com",
              "firstName": "Emily",
              "lastName": "Johnson",
              "gender": "female",
              "image": "https://dummyjson.com/icon/emilys/128"
            }
          }
        }
      ],
    },
  },
];

export default testCases;
