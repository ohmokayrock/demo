import * as testContext from "../../../../shared/test-context";
import * as utils from '../../../../../../../../core/utils/utils';

const testCases = [
  {
    "TS_CREATE_JOB_001": {
      api: [
        {
          nameApi:
            testContext.backendConfig.all_item.services.customer.post_customer.api.name_api,
          description: "Post Add Customer",
          request: {
            url: testContext.baseUrl + testContext.backendConfig.all_item.services.customer.post_customer.api.prefix,
            method: "POST",
            body: {
              "firstName": "Muhammad",
              "lastName": "Ovi",
              "age": 250
            }
          },
          response: {
            statusCode: 200,
            expectResponse: {
              "id": 209,
              "firstName": "Muhammad",
              "lastName": "Ovi",
              "maidenName": "",
              "age": 250,
              "gender": "",
              "email": "",
              "phone": "",
              "username": "",
              "password": "",
              "birthDate": "",
              "image": "",
              "bloodGroup": "",
              "height": null,
              "weight": null,
              "eyeColor": "",
              "hair": {
                "color": "",
                "type": ""
              },
              "ip": "",
              "address": {
                "address": "",
                "city": "",
                "state": "",
                "stateCode": "",
                "postalCode": "",
                "coordinates": {
                  "lat": null,
                  "lng": null
                },
                "country": ""
              },
              "macAddress": "",
              "university": "",
              "bank": {
                "cardExpire": "",
                "cardNumber": "",
                "cardType": "",
                "currency": "",
                "iban": ""
              },
              "company": {
                "department": "",
                "name": "",
                "title": "",
                "address": {
                  "address": "",
                  "city": "",
                  "state": "",
                  "stateCode": "",
                  "postalCode": "",
                  "coordinates": {
                    "lat": null,
                    "lng": null
                  },
                  "country": ""
                }
              },
              "ein": "",
              "ssn": "",
              "userAgent": "",
              "crypto": {
                "coin": "",
                "wallet": "",
                "network": ""
              },
              "role": "user"
            }
          }
        }
      ],
    },
  },
];

export default testCases;
