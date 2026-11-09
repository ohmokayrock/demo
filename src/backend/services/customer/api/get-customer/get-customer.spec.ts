import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import * as typeBaseCustomer from '../../../../../../core/types/customer';
import * as typeBaseToken from '../../../../../../core/types/token';
import * as checkResponse from './check-response';
import * as checkResponseToken from '../../../auth/api/post-token/check-response';
import * as loadJson from '../../../../../../core/utils/load-ts';
import * as utils from '../../../../../../core/utils/utils';
import * as testContext from '../../shared/test-context';
import * as typeForAuth from '../../shared/type';
import * as requiredTypeCustomer from '../../../../../../core/required-types/customer';
import * as requiredTypeToken from '../../../../../../core/required-types/token';
import * as sessionManagement from '../../../../../../core/utils/session-managment';

let allRequestAndResponse: typeForAuth.AllResponse = {};

test.beforeAll(async () => {
    const responseToken: typeBaseToken.ResponseLogin =
        await sessionManagement.postToken({
            fileNamePostToken: 'TS_CREATE_TOKEN_001.ts',
            pathFilePostToken: testContext.backendConfig.all_item.services.auth.base_path +
                testContext.backendConfig.all_item.services.auth.post_token.test_case_path + "/positive",
        });
    allRequestAndResponse.responseBodyPostToken = responseToken;
});

test.describe(`${testContext.nameApiGetCustomer}`, () => {
    const folders = fs.readdirSync(testContext.testCasePath.getCustomer, { withFileTypes: true })
        .filter(entry => entry.isDirectory());

    for (const folder of folders) {
        const folderPath = path.join(testContext.testCasePath.getCustomer, folder.name);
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
                    const req: typeForAuth.TypeForCheckRequest = {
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
                    const checkResponseData: typeForAuth.typeForPage = {
                        statusCode: responseJson.status(),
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

function handleCheckResponse(dataForCheckResponse: typeForAuth.typeForPage) {
    if (dataForCheckResponse.nameApiForCheck == testContext.nameApiGetCustomer) {
        if (dataForCheckResponse.statusCode === dataForCheckResponse.expectResponse.statusCode) {
            const expectResponse = dataForCheckResponse.expectResponse.expectResponse as unknown as typeBaseCustomer.ResponseGetCustomer;
            checkResponse.checkResponseSuccess(dataForCheckResponse.responseBody, expectResponse);
        }
    } else if (dataForCheckResponse.nameApiForCheck == testContext.nameApiPostToken) {
        if (dataForCheckResponse.statusCode === dataForCheckResponse.expectResponse.statusCode) {
            const expectResponse = dataForCheckResponse.expectResponse.expectResponse as unknown as typeBaseToken.ResponseLogin;
            checkResponseToken.checkResponseSuccess(dataForCheckResponse.responseBody, expectResponse);
        }
    } else {
        throw new Error(`❌ Invalid nameApi: ${dataForCheckResponse.nameApiForCheck}`);
    }
}

async function checkType(data: any) {
    let requestApi: any;
    if (data.nameApi == testContext.nameApiGetCustomer) {
        const accessToken = allRequestAndResponse.responseBodyPostToken?.accessToken;
        if (!accessToken) {
            throw new Error('Access token not found');
        }
        const requestBodyGetCustomer: typeBaseCustomer.RequestGetCustomer = {
            ...data.request,
            headers: {
                ...data.request.headers,
                Authorization: `Bearer ${accessToken}`,
            },
        };
        requestApi = requestBodyGetCustomer as typeBaseCustomer.RequestGetCustomer;
        console.log(requestApi);
        requestApi = requiredTypeCustomer.GetCustomerSchema.parse(requestApi);
    } else if (data.nameApi == testContext.nameApiPostToken) {
        requestApi = data.request as typeBaseToken.RequestLogin;
        requestApi = requiredTypeToken.TokenScheman.parse(requestApi);
    } else {
        throw new Error(`❌ Invalid nameApi: ${data.nameApi}`);
    }
    return requestApi
}
