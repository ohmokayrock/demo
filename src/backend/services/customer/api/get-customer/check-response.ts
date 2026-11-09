import { expect } from '@playwright/test';
import * as typeBase from '../../../../../../core/types/customer';

export function checkResponseSuccess(
    responseBody: typeBase.ResponseGetCustomer,
    expectedResponse: typeBase.ResponseGetCustomer,
) {
    expect(responseBody).toEqual(expectedResponse);
}

export function checkResponseError(
    responseBody: typeBase.ResponseGetCustomer,
    expectedResponse: typeBase.ResponseGetCustomer,
) {
    expect(responseBody).toEqual(expectedResponse);
}

