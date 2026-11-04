import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import * as typeBaseCustomer from '../../../../../../core/types/customer';
import * as checkResponse from './check-response';
import * as loadJson from '../../../../../../core/utils/load-ts';
import * as utils from '../../../../../../core/utils/utils';
import * as testContext from '../../shared/test-context';
import * as typeForPostCustomerJob from '../../shared/type';
import * as requiredTypeCustomer from '../../../../../../core/required-types/customer';

test.describe(`${testContext.nameApiAddCustomer}`, () => {
    const folders = fs.readdirSync(testContext.testCasePath.addCustomer, { withFileTypes: true })
        .filter(entry => entry.isDirectory());

    for (const folder of folders) {
        const folderPath = path.join(testContext.testCasePath.addCustomer, folder.name);
        const testCasesPositive = loadJson.loadAllTestCasesFromTS(folderPath);
        test.describe(folder.name.toUpperCase(), () => {
            for (const tc of testCasesPositive) {
                const data = tc.data;
                if (!data) continue;
                callApiAndCheckResponse(data);
            }
        });
    }
});

function callApiAndCheckResponse(
    data: any,
) {
    for (const item of data) {
        for (const [testName, testData] of Object.entries(item)) {
            test(testName, async () => {
                for (const api of (testData as any).api) {
                    const requestRaw = typeof api.request === 'function'
                        ? api.request()
                        : api.request;
                    const req: typeForPostCustomerJob.TypeForCheckRequest = {
                        request: requestRaw,
                        nameApi: api.nameApi
                    };
                    const requestApi = await checkType(req);
                    console.log(`${api.description}\nRequest:\n${JSON.stringify(requestApi, null, 2)}`);
                    const responseJson = await utils.inputForCallApi(
                        { method: requestApi.method },
                        requestApi
                    );
                    const responseParse = await responseJson.json();
                    console.log(`${api.description}\nResponse:\n${JSON.stringify(responseParse, null, 2)}`);
                    const checkResponseData: typeForPostCustomerJob.typeForPage = {
                        statusCode: Number(api.response.statusCode),
                        expectResponse: api.response,
                        responseBody: responseParse,
                        nameApiForCheck: req.nameApi
                    };
                    handleCheckResponse(checkResponseData);
                }
            });
        }
    }
}

function handleCheckResponse(dataForCheckResponse: typeForPostCustomerJob.typeForPage) {
    if (dataForCheckResponse.nameApiForCheck == testContext.nameApiAddCustomer) {
        if (dataForCheckResponse.statusCode === dataForCheckResponse.expectResponse.statusCode) {
            const expectResponse = dataForCheckResponse.expectResponse.expectResponse as unknown as typeBaseCustomer.ResponseAddCustomer;
            checkResponse.checkResponseSuccess(dataForCheckResponse.responseBody, expectResponse);
        }
    } else {
        throw new Error(`❌ Invalid nameApi: ${dataForCheckResponse.nameApiForCheck}`);
    }
}

async function checkType(data: any) {
    let requestApi: any;
    if (data.nameApi == testContext.nameApiAddCustomer) {
        requestApi = data.request as typeBaseCustomer.RequestAddCustomer;
        requestApi = requiredTypeCustomer.AddCustomerSchema.parse(requestApi);
    } else {
        throw new Error(`❌ Invalid nameApi: ${data.nameApi}`);
    }
    return requestApi
}
