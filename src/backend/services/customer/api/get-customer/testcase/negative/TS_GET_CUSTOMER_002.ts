import * as testContext from "../../../../shared/test-context";

const testCases = [
  {
    "TS_GET_CUSTOMER_002": {
      api: [
        {
          nameApi:
            testContext.backendConfig.all_item.services.customer.get_customer.api.name_api,
          description: "GET Customer",
          request: {
            url: testContext.baseUrl +
              testContext.backendConfig.all_item.services.customer.get_customer.api.prefix + "9999",
            method: "GET",
          },
          response: {
            statusCode: 404,
            expectResponse: {
              "message": "User with id '9999' not found"
            }
          }
        }
      ],
    },
  },
];

export default testCases;
