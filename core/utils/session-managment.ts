import { Browser } from '@playwright/test';
import * as fs from 'fs';
import * as loadTs from './load-ts';
import * as utils from './utils';
import * as typeBaseToken from '../types/token';
import * as requiredTypeToken from '../required-types/token';
import * as checkResponsePostToken from '../../src/backend/services/auth/api/post-token/check-response';

export async function postToken(
    data: {
        fileNamePostToken: string,
        pathFilePostToken: string,
    }
): Promise<typeBaseToken.ResponseLogin> {
    let responseBodyToken: typeBaseToken.ResponseLogin;
    const requestData = loadTs.loadTestCaseByFileName(
        data.fileNamePostToken,
        data.pathFilePostToken
    );
    for (const [, testData] of Object.entries(requestData)) {
        const inner: any = Object.values(testData as any)[0];
        const apiList = typeof inner.api === 'function'
            ? inner.api()
            : inner.api;
        for (const api of apiList) {
            const requestApi = requiredTypeToken.TokenScheman.parse(api.request);
            console.log(`${api.description}\nRequest:\n${JSON.stringify(requestApi, null, 2)}`);
            const response = await utils.inputForCallApi(
                { method: api.request.method },
                requestApi
            );
            const responseParse = await response.json();
            responseBodyToken = responseParse;
            console.log(`${api.description}\nResponse:\n${JSON.stringify(responseParse, null, 2)}`);
            checkResponsePostToken.checkResponseSuccess(
                responseParse,
                api.response.expectResponse
            );
        }
    }
    return responseBodyToken!;
}
